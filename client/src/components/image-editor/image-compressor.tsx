import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Minimize2, Download, X, RotateCcw, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  createImageFromFile, 
  compressImage, 
  downloadImage, 
  formatFileSize,
  calculateCompressionRatio,
  type ImageInfo 
} from "@/lib/image-utils";
import { useToast } from "@/hooks/use-toast";

const compressSchema = z.object({
  quality: z.number().min(1).max(100),
  format: z.enum(["jpeg", "png", "webp"]),
  maxWidth: z.number().optional(),
  maxHeight: z.number().optional(),
});

type CompressFormData = z.infer<typeof compressSchema>;

interface ImageCompressorProps {
  file: File;
  imageInfo: ImageInfo;
  onClose: () => void;
}

const compressionPresets = [
  { name: "Web Optimized", quality: 85, maxWidth: 1920, maxHeight: 1080 },
  { name: "High Quality", quality: 95, maxWidth: undefined, maxHeight: undefined },
  { name: "Balanced", quality: 75, maxWidth: 1600, maxHeight: 1200 },
  { name: "Small File", quality: 60, maxWidth: 1200, maxHeight: 900 },
  { name: "Ultra Compressed", quality: 40, maxWidth: 800, maxHeight: 600 },
];

export default function ImageCompressor({ file, imageInfo, onClose }: ImageCompressorProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [previewSize, setPreviewSize] = useState<number | null>(null);
  const { toast } = useToast();

  const form = useForm<CompressFormData>({
    resolver: zodResolver(compressSchema),
    defaultValues: {
      quality: 80,
      format: "jpeg",
      maxWidth: undefined,
      maxHeight: undefined,
    },
  });

  const watchedQuality = form.watch("quality");
  const watchedFormat = form.watch("format");
  const watchedMaxWidth = form.watch("maxWidth");
  const watchedMaxHeight = form.watch("maxHeight");

  const handlePresetSelect = (preset: string) => {
    const selectedPreset = compressionPresets.find(p => p.name === preset);
    if (selectedPreset) {
      form.setValue("quality", selectedPreset.quality);
      form.setValue("maxWidth", selectedPreset.maxWidth);
      form.setValue("maxHeight", selectedPreset.maxHeight);
      setPreviewUrl(null);
      setPreviewSize(null);
    }
  };

  const resetSettings = () => {
    form.reset({
      quality: 80,
      format: "jpeg",
      maxWidth: undefined,
      maxHeight: undefined,
    });
    setPreviewUrl(null);
    setPreviewSize(null);
  };

  const generatePreview = async () => {
    setIsProcessing(true);
    try {
      const image = await createImageFromFile(file);
      const compressedBlob = await compressImage(image, {
        quality: watchedQuality,
        maxWidth: watchedMaxWidth,
        maxHeight: watchedMaxHeight,
        format: watchedFormat,
      });
      
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
      
      const newPreviewUrl = URL.createObjectURL(compressedBlob);
      setPreviewUrl(newPreviewUrl);
      setPreviewSize(compressedBlob.size);
      
      toast({
        title: "Preview Generated",
        description: `Compression preview ready. Size reduced by ${calculateCompressionRatio(imageInfo.size, compressedBlob.size)}%`,
      });
    } catch (error) {
      toast({
        title: "Preview Error",
        description: "Failed to generate compression preview",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCompress = async () => {
    setIsProcessing(true);
    try {
      const image = await createImageFromFile(file);
      const compressedBlob = await compressImage(image, {
        quality: watchedQuality,
        maxWidth: watchedMaxWidth,
        maxHeight: watchedMaxHeight,
        format: watchedFormat,
      });
      
      const extension = watchedFormat === 'jpeg' ? 'jpg' : watchedFormat;
      const filename = `compressed-${file.name.replace(/\.[^/.]+$/, '')}.${extension}`;
      downloadImage(compressedBlob, filename);
      
      const compressionRatio = calculateCompressionRatio(imageInfo.size, compressedBlob.size);
      toast({
        title: "Image Compressed",
        description: `File size reduced by ${compressionRatio}% (${formatFileSize(imageInfo.size)} → ${formatFileSize(compressedBlob.size)})`,
      });
    } catch (error) {
      toast({
        title: "Compression Error",
        description: "Failed to compress image. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const getQualityLabel = (quality: number) => {
    if (quality >= 90) return "Excellent";
    if (quality >= 80) return "High";
    if (quality >= 70) return "Good";
    if (quality >= 60) return "Fair";
    return "Low";
  };

  const getEstimatedCompression = () => {
    // Rough estimation based on quality and format
    let baseCompression = 100 - watchedQuality;
    
    if (watchedFormat === 'webp') baseCompression += 15;
    else if (watchedFormat === 'jpeg') baseCompression += 5;
    
    if (watchedMaxWidth && watchedMaxWidth < imageInfo.width) {
      const sizeReduction = 1 - (watchedMaxWidth / imageInfo.width);
      baseCompression += sizeReduction * 50;
    }
    
    return Math.min(Math.max(baseCompression, 0), 90);
  };

  return (
    <Card className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-purple-500 to-purple-600 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Minimize2 className="text-white text-xl" />
            <h3 className="text-xl font-semibold text-white">Image Compressor</h3>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="text-white hover:bg-purple-600"
            data-testid="button-close-compressor"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
        <p className="text-purple-100 text-sm mt-1">
          Original: {imageInfo.width} × {imageInfo.height} • {formatFileSize(imageInfo.size)}
        </p>
      </CardHeader>

      <CardContent className="p-6">
        <div className="space-y-6">
          {/* Compression Presets */}
          <div>
            <Label className="text-sm text-gray-600 mb-2 block">Quick Presets</Label>
            <Select onValueChange={handlePresetSelect}>
              <SelectTrigger className="w-full" data-testid="select-compress-preset">
                <SelectValue placeholder="Choose a compression preset..." />
              </SelectTrigger>
              <SelectContent>
                {compressionPresets.map((preset) => (
                  <SelectItem key={preset.name} value={preset.name}>
                    {preset.name} (Quality: {preset.quality}%)
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Output Format */}
          <div>
            <Label className="text-sm text-gray-600 mb-2 block">Output Format</Label>
            <Select
              value={watchedFormat}
              onValueChange={(value) => form.setValue("format", value as "jpeg" | "png" | "webp")}
            >
              <SelectTrigger className="w-full" data-testid="select-output-format">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="jpeg">JPEG (Best compression, no transparency)</SelectItem>
                <SelectItem value="png">PNG (Lossless, supports transparency)</SelectItem>
                <SelectItem value="webp">WebP (Modern format, excellent compression)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Quality Slider */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <Label className="text-sm text-gray-600">
                Quality: {watchedQuality}% ({getQualityLabel(watchedQuality)})
              </Label>
              <span className="text-xs text-gray-500">
                Est. {Math.round(getEstimatedCompression())}% size reduction
              </span>
            </div>
            <Slider
              value={[watchedQuality]}
              onValueChange={(value) => form.setValue("quality", value[0])}
              max={100}
              min={1}
              step={1}
              className="w-full"
              data-testid="slider-quality"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>Smallest file</span>
              <span>Best quality</span>
            </div>
          </div>

          {/* Max Dimensions */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-sm text-gray-600 mb-2 block">Max Width (optional)</Label>
              <input
                type="number"
                placeholder="No limit"
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                value={watchedMaxWidth || ''}
                onChange={(e) => form.setValue("maxWidth", e.target.value ? parseInt(e.target.value) : undefined)}
                data-testid="input-max-width"
              />
            </div>
            <div>
              <Label className="text-sm text-gray-600 mb-2 block">Max Height (optional)</Label>
              <input
                type="number"
                placeholder="No limit"
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                value={watchedMaxHeight || ''}
                onChange={(e) => form.setValue("maxHeight", e.target.value ? parseInt(e.target.value) : undefined)}
                data-testid="input-max-height"
              />
            </div>
          </div>

          {/* Compression Info */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <h4 className="font-medium text-gray-900 mb-2">Original Image</h4>
              <p className="text-sm text-gray-600">
                Format: {imageInfo.type.split('/')[1].toUpperCase()}
              </p>
              <p className="text-sm text-gray-600">
                Size: {formatFileSize(imageInfo.size)}
              </p>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg">
              <h4 className="font-medium text-gray-900 mb-2">Compressed Image</h4>
              <p className="text-sm text-gray-600">
                Format: {watchedFormat.toUpperCase()}
              </p>
              <p className="text-sm text-gray-600">
                {previewSize ? (
                  <>
                    Size: {formatFileSize(previewSize)}
                    <span className="text-green-600 block text-xs">
                      {calculateCompressionRatio(imageInfo.size, previewSize)}% smaller
                    </span>
                  </>
                ) : (
                  "Generate preview to see size"
                )}
              </p>
            </div>
          </div>

          {/* Preview */}
          {previewUrl && (
            <div className="space-y-2">
              <Label className="text-sm text-gray-600">Compression Preview</Label>
              <div className="border rounded-lg p-4 bg-gray-50 text-center">
                <img
                  src={previewUrl}
                  alt="Compressed preview"
                  className="max-w-full max-h-64 mx-auto border rounded"
                  data-testid="compress-preview-image"
                />
                <p className="text-xs text-gray-500 mt-2">
                  Preview may not reflect final quality on all devices
                </p>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="space-y-3">
            <div className="flex space-x-3">
              <Button
                variant="outline"
                onClick={generatePreview}
                disabled={isProcessing}
                className="flex-1"
                data-testid="button-generate-compress-preview"
              >
                <Eye className="mr-2 h-4 w-4" />
                {isProcessing ? "Generating..." : "Preview"}
              </Button>
              <Button
                variant="outline"
                onClick={resetSettings}
                data-testid="button-reset-compress-settings"
              >
                <RotateCcw className="mr-2 h-4 w-4" />
                Reset
              </Button>
            </div>
            
            <div className="flex space-x-3">
              <Button
                onClick={handleCompress}
                disabled={isProcessing}
                className="flex-1 bg-purple-500 hover:bg-purple-600 text-white"
                data-testid="button-compress-download"
              >
                <Download className="mr-2 h-4 w-4" />
                {isProcessing ? "Compressing..." : "Compress & Download"}
              </Button>
              <Button
                variant="outline"
                onClick={onClose}
                className="px-6"
                data-testid="button-cancel-compress"
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}