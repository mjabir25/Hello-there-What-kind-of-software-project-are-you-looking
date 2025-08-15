import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Maximize, Download, X, Link, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  createImageFromFile, 
  resizeImage, 
  downloadImage, 
  formatFileSize,
  type ImageInfo 
} from "@/lib/image-utils";
import { useToast } from "@/hooks/use-toast";

const resizeSchema = z.object({
  width: z.number().min(1).max(10000),
  height: z.number().min(1).max(10000),
  maintainAspectRatio: z.boolean(),
});

type ResizeFormData = z.infer<typeof resizeSchema>;

interface ImageResizerProps {
  file: File;
  imageInfo: ImageInfo;
  onClose: () => void;
}

const presetSizes = [
  { name: "Instagram Square", width: 1080, height: 1080 },
  { name: "Instagram Story", width: 1080, height: 1920 },
  { name: "Facebook Cover", width: 1200, height: 630 },
  { name: "Twitter Header", width: 1500, height: 500 },
  { name: "YouTube Thumbnail", width: 1280, height: 720 },
  { name: "LinkedIn Post", width: 1200, height: 627 },
  { name: "HD (1080p)", width: 1920, height: 1080 },
  { name: "4K UHD", width: 3840, height: 2160 },
  { name: "A4 (300 DPI)", width: 2480, height: 3508 },
  { name: "Letter (300 DPI)", width: 2550, height: 3300 },
];

export default function ImageResizer({ file, imageInfo, onClose }: ImageResizerProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<ResizeFormData>({
    resolver: zodResolver(resizeSchema),
    defaultValues: {
      width: imageInfo.width,
      height: imageInfo.height,
      maintainAspectRatio: true,
    },
  });

  const watchedWidth = form.watch("width");
  const watchedHeight = form.watch("height");
  const watchedMaintainAspectRatio = form.watch("maintainAspectRatio");

  const handleWidthChange = (width: number) => {
    form.setValue("width", width);
    if (watchedMaintainAspectRatio && imageInfo.width > 0) {
      const aspectRatio = imageInfo.width / imageInfo.height;
      const newHeight = Math.round(width / aspectRatio);
      form.setValue("height", newHeight);
    }
  };

  const handleHeightChange = (height: number) => {
    form.setValue("height", height);
    if (watchedMaintainAspectRatio && imageInfo.height > 0) {
      const aspectRatio = imageInfo.width / imageInfo.height;
      const newWidth = Math.round(height * aspectRatio);
      form.setValue("width", newWidth);
    }
  };

  const handlePresetSelect = (preset: string) => {
    const selectedPreset = presetSizes.find(p => p.name === preset);
    if (selectedPreset) {
      form.setValue("width", selectedPreset.width);
      form.setValue("height", selectedPreset.height);
      form.setValue("maintainAspectRatio", false);
    }
  };

  const resetToOriginal = () => {
    form.setValue("width", imageInfo.width);
    form.setValue("height", imageInfo.height);
    form.setValue("maintainAspectRatio", true);
    setPreviewUrl(null);
  };

  const generatePreview = async () => {
    try {
      const image = await createImageFromFile(file);
      const resizedBlob = await resizeImage(image, {
        width: watchedWidth,
        height: watchedHeight,
        maintainAspectRatio: false,
      });
      
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
      
      const newPreviewUrl = URL.createObjectURL(resizedBlob);
      setPreviewUrl(newPreviewUrl);
    } catch (error) {
      toast({
        title: "Preview Error",
        description: "Failed to generate preview",
        variant: "destructive",
      });
    }
  };

  const handleResize = async () => {
    setIsProcessing(true);
    try {
      const image = await createImageFromFile(file);
      const resizedBlob = await resizeImage(image, {
        width: watchedWidth,
        height: watchedHeight,
        maintainAspectRatio: false,
      });
      
      const filename = `resized-${watchedWidth}x${watchedHeight}-${file.name.replace(/\.[^/.]+$/, '')}.png`;
      downloadImage(resizedBlob, filename);
      
      toast({
        title: "Image Resized",
        description: `Your image has been resized to ${watchedWidth}×${watchedHeight} and downloaded.`,
      });
    } catch (error) {
      toast({
        title: "Resize Error",
        description: "Failed to resize image. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const calculateNewSize = () => {
    const originalSize = imageInfo.size;
    const pixelRatio = (watchedWidth * watchedHeight) / (imageInfo.width * imageInfo.height);
    const estimatedSize = Math.round(originalSize * pixelRatio);
    return estimatedSize;
  };

  const getSizeChangePercentage = () => {
    const newSize = calculateNewSize();
    const change = ((newSize - imageInfo.size) / imageInfo.size) * 100;
    return Math.round(change);
  };

  return (
    <Card className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-green-500 to-green-600 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Maximize className="text-white text-xl" />
            <h3 className="text-xl font-semibold text-white">Image Resizer</h3>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="text-white hover:bg-green-600"
            data-testid="button-close-resizer"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
        <p className="text-green-100 text-sm mt-1">
          Original: {imageInfo.width} × {imageInfo.height} • {formatFileSize(imageInfo.size)}
        </p>
      </CardHeader>

      <CardContent className="p-6">
        <div className="space-y-6">
          {/* Preset Sizes */}
          <div>
            <Label className="text-sm text-gray-600 mb-2 block">Quick Presets</Label>
            <Select onValueChange={handlePresetSelect}>
              <SelectTrigger className="w-full" data-testid="select-resize-preset">
                <SelectValue placeholder="Choose a preset size..." />
              </SelectTrigger>
              <SelectContent>
                {presetSizes.map((preset) => (
                  <SelectItem key={preset.name} value={preset.name}>
                    {preset.name} ({preset.width} × {preset.height})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Custom Dimensions */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="maintain-aspect-ratio"
                checked={watchedMaintainAspectRatio}
                onCheckedChange={(checked) => form.setValue("maintainAspectRatio", !!checked)}
                data-testid="checkbox-maintain-aspect-ratio"
              />
              <Label htmlFor="maintain-aspect-ratio" className="flex items-center text-sm cursor-pointer">
                <Link className="mr-1 h-3 w-3" />
                Maintain aspect ratio
              </Label>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="resize-width" className="text-sm text-gray-600">Width (px)</Label>
                <Input
                  id="resize-width"
                  type="number"
                  min="1"
                  max="10000"
                  className="mt-1"
                  data-testid="input-resize-width"
                  value={watchedWidth}
                  onChange={(e) => handleWidthChange(parseInt(e.target.value) || 1)}
                />
              </div>
              <div>
                <Label htmlFor="resize-height" className="text-sm text-gray-600">Height (px)</Label>
                <Input
                  id="resize-height"
                  type="number"
                  min="1"
                  max="10000"
                  className="mt-1"
                  data-testid="input-resize-height"
                  value={watchedHeight}
                  onChange={(e) => handleHeightChange(parseInt(e.target.value) || 1)}
                />
              </div>
            </div>
          </div>

          {/* Size Information */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <h4 className="font-medium text-gray-900 mb-2">Original Image</h4>
              <p className="text-sm text-gray-600">
                Dimensions: {imageInfo.width} × {imageInfo.height}
              </p>
              <p className="text-sm text-gray-600">
                Size: {formatFileSize(imageInfo.size)}
              </p>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg">
              <h4 className="font-medium text-gray-900 mb-2">New Image</h4>
              <p className="text-sm text-gray-600">
                Dimensions: {watchedWidth} × {watchedHeight}
              </p>
              <p className="text-sm text-gray-600">
                Est. Size: {formatFileSize(calculateNewSize())}
              </p>
              <p className={`text-xs mt-1 ${getSizeChangePercentage() > 0 ? 'text-orange-600' : 'text-green-600'}`}>
                {getSizeChangePercentage() > 0 ? '+' : ''}{getSizeChangePercentage()}% size change
              </p>
            </div>
          </div>

          {/* Preview */}
          {previewUrl && (
            <div className="space-y-2">
              <Label className="text-sm text-gray-600">Preview</Label>
              <div className="border rounded-lg p-4 bg-gray-50 text-center">
                <img
                  src={previewUrl}
                  alt="Resized preview"
                  className="max-w-full max-h-64 mx-auto border rounded"
                  data-testid="resize-preview-image"
                />
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="space-y-3">
            <div className="flex space-x-3">
              <Button
                variant="outline"
                onClick={generatePreview}
                className="flex-1"
                data-testid="button-generate-preview"
              >
                Generate Preview
              </Button>
              <Button
                variant="outline"
                onClick={resetToOriginal}
                data-testid="button-reset-dimensions"
              >
                <RotateCcw className="mr-2 h-4 w-4" />
                Reset
              </Button>
            </div>
            
            <div className="flex space-x-3">
              <Button
                onClick={handleResize}
                disabled={isProcessing}
                className="flex-1 bg-green-500 hover:bg-green-600 text-white"
                data-testid="button-resize-download"
              >
                <Download className="mr-2 h-4 w-4" />
                {isProcessing ? "Resizing..." : "Resize & Download"}
              </Button>
              <Button
                variant="outline"
                onClick={onClose}
                className="px-6"
                data-testid="button-cancel-resize"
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