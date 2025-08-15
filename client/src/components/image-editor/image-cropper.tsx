import { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Crop, RotateCcw, Download, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { 
  createImageFromFile, 
  cropImage, 
  downloadImage, 
  formatFileSize,
  type ImageInfo,
  type CropArea 
} from "@/lib/image-utils";
import { useToast } from "@/hooks/use-toast";

const cropSchema = z.object({
  x: z.number().min(0),
  y: z.number().min(0),
  width: z.number().min(1),
  height: z.number().min(1),
});

type CropFormData = z.infer<typeof cropSchema>;

interface ImageCropperProps {
  file: File;
  imageInfo: ImageInfo;
  onClose: () => void;
}

export default function ImageCropper({ file, imageInfo, onClose }: ImageCropperProps) {
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [cropArea, setCropArea] = useState<CropArea>({
    x: 0,
    y: 0,
    width: Math.min(imageInfo.width, 300),
    height: Math.min(imageInfo.height, 300),
  });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [isProcessing, setIsProcessing] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { toast } = useToast();

  const form = useForm<CropFormData>({
    resolver: zodResolver(cropSchema),
    defaultValues: cropArea,
  });

  useEffect(() => {
    createImageFromFile(file)
      .then(setImage)
      .catch(() => {
        toast({
          title: "Error",
          description: "Failed to load image",
          variant: "destructive",
        });
      });
  }, [file, toast]);

  useEffect(() => {
    if (image && canvasRef.current) {
      drawCanvas();
    }
  }, [image, cropArea]);

  useEffect(() => {
    form.reset(cropArea);
  }, [cropArea, form]);

  const drawCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx || !image) return;

    const maxWidth = 600;
    const maxHeight = 400;
    
    let displayWidth = image.width;
    let displayHeight = image.height;
    
    if (displayWidth > maxWidth) {
      displayHeight = (displayHeight * maxWidth) / displayWidth;
      displayWidth = maxWidth;
    }
    
    if (displayHeight > maxHeight) {
      displayWidth = (displayWidth * maxHeight) / displayHeight;
      displayHeight = maxHeight;
    }
    
    canvas.width = displayWidth;
    canvas.height = displayHeight;
    
    const scaleX = displayWidth / image.width;
    const scaleY = displayHeight / image.height;
    
    // Clear canvas
    ctx.clearRect(0, 0, displayWidth, displayHeight);
    
    // Draw image
    ctx.drawImage(image, 0, 0, displayWidth, displayHeight);
    
    // Draw crop overlay
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    ctx.fillRect(0, 0, displayWidth, displayHeight);
    
    // Clear crop area
    const scaledCropX = cropArea.x * scaleX;
    const scaledCropY = cropArea.y * scaleY;
    const scaledCropWidth = cropArea.width * scaleX;
    const scaledCropHeight = cropArea.height * scaleY;
    
    ctx.clearRect(scaledCropX, scaledCropY, scaledCropWidth, scaledCropHeight);
    ctx.drawImage(
      image,
      cropArea.x, cropArea.y, cropArea.width, cropArea.height,
      scaledCropX, scaledCropY, scaledCropWidth, scaledCropHeight
    );
    
    // Draw crop border
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2;
    ctx.strokeRect(scaledCropX, scaledCropY, scaledCropWidth, scaledCropHeight);
    
    // Draw corner handles
    const handleSize = 8;
    ctx.fillStyle = '#3b82f6';
    [
      [scaledCropX - handleSize/2, scaledCropY - handleSize/2],
      [scaledCropX + scaledCropWidth - handleSize/2, scaledCropY - handleSize/2],
      [scaledCropX - handleSize/2, scaledCropY + scaledCropHeight - handleSize/2],
      [scaledCropX + scaledCropWidth - handleSize/2, scaledCropY + scaledCropHeight - handleSize/2],
    ].forEach(([x, y]) => {
      ctx.fillRect(x, y, handleSize, handleSize);
    });
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas || !image) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const scaleX = canvas.width / image.width;
    const scaleY = canvas.height / image.height;
    
    const scaledCropX = cropArea.x * scaleX;
    const scaledCropY = cropArea.y * scaleY;
    const scaledCropWidth = cropArea.width * scaleX;
    const scaledCropHeight = cropArea.height * scaleY;
    
    if (
      x >= scaledCropX &&
      x <= scaledCropX + scaledCropWidth &&
      y >= scaledCropY &&
      y <= scaledCropY + scaledCropHeight
    ) {
      setIsDragging(true);
      setDragStart({ x: x - scaledCropX, y: y - scaledCropY });
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDragging || !canvasRef.current || !image) return;

    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const scaleX = image.width / canvas.width;
    const scaleY = image.height / canvas.height;
    
    const newX = Math.max(0, Math.min((x - dragStart.x) * scaleX, image.width - cropArea.width));
    const newY = Math.max(0, Math.min((y - dragStart.y) * scaleY, image.height - cropArea.height));
    
    setCropArea(prev => ({ ...prev, x: newX, y: newY }));
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const onFormSubmit = (data: CropFormData) => {
    const newCropArea = {
      x: Math.max(0, Math.min(data.x, imageInfo.width - data.width)),
      y: Math.max(0, Math.min(data.y, imageInfo.height - data.height)),
      width: Math.min(data.width, imageInfo.width - data.x),
      height: Math.min(data.height, imageInfo.height - data.y),
    };
    setCropArea(newCropArea);
  };

  const handleCrop = async () => {
    if (!image) return;

    setIsProcessing(true);
    try {
      const croppedBlob = await cropImage(image, cropArea);
      const filename = `cropped-${file.name.replace(/\.[^/.]+$/, '')}.png`;
      downloadImage(croppedBlob, filename);
      
      toast({
        title: "Image Cropped",
        description: "Your cropped image has been downloaded successfully.",
      });
    } catch (error) {
      toast({
        title: "Crop Error",
        description: "Failed to crop image. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const resetCrop = () => {
    const newCropArea = {
      x: 0,
      y: 0,
      width: Math.min(imageInfo.width, 300),
      height: Math.min(imageInfo.height, 300),
    };
    setCropArea(newCropArea);
  };

  return (
    <Card className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Crop className="text-white text-xl" />
            <h3 className="text-xl font-semibold text-white">Image Cropper</h3>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="text-white hover:bg-blue-600"
            data-testid="button-close-cropper"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
        <p className="text-blue-100 text-sm mt-1">
          {imageInfo.width} × {imageInfo.height} • {formatFileSize(imageInfo.size)}
        </p>
      </CardHeader>

      <CardContent className="p-6">
        <div className="space-y-6">
          {/* Canvas */}
          <div className="border rounded-lg p-4 bg-gray-50">
            <canvas
              ref={canvasRef}
              className="max-w-full border rounded cursor-move"
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              data-testid="crop-canvas"
            />
            <p className="text-xs text-gray-500 mt-2 text-center">
              Click and drag the crop area to reposition it
            </p>
          </div>

          {/* Crop Controls */}
          <form onSubmit={form.handleSubmit(onFormSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <Label htmlFor="crop-x" className="text-sm text-gray-600">X Position</Label>
                <Input
                  id="crop-x"
                  type="number"
                  min="0"
                  max={imageInfo.width}
                  className="mt-1"
                  data-testid="input-crop-x"
                  {...form.register("x", { valueAsNumber: true })}
                />
              </div>
              <div>
                <Label htmlFor="crop-y" className="text-sm text-gray-600">Y Position</Label>
                <Input
                  id="crop-y"
                  type="number"
                  min="0"
                  max={imageInfo.height}
                  className="mt-1"
                  data-testid="input-crop-y"
                  {...form.register("y", { valueAsNumber: true })}
                />
              </div>
              <div>
                <Label htmlFor="crop-width" className="text-sm text-gray-600">Width</Label>
                <Input
                  id="crop-width"
                  type="number"
                  min="1"
                  max={imageInfo.width}
                  className="mt-1"
                  data-testid="input-crop-width"
                  {...form.register("width", { valueAsNumber: true })}
                />
              </div>
              <div>
                <Label htmlFor="crop-height" className="text-sm text-gray-600">Height</Label>
                <Input
                  id="crop-height"
                  type="number"
                  min="1"
                  max={imageInfo.height}
                  className="mt-1"
                  data-testid="input-crop-height"
                  {...form.register("height", { valueAsNumber: true })}
                />
              </div>
            </div>

            <div className="flex space-x-3">
              <Button
                type="submit"
                variant="outline"
                className="flex-1"
                data-testid="button-apply-crop-settings"
              >
                Apply Settings
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={resetCrop}
                data-testid="button-reset-crop"
              >
                <RotateCcw className="mr-2 h-4 w-4" />
                Reset
              </Button>
            </div>
          </form>

          {/* Crop Info */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-2">Crop Preview</h4>
            <p className="text-sm text-gray-600">
              Size: {cropArea.width} × {cropArea.height} pixels
            </p>
            <p className="text-sm text-gray-600">
              Position: ({Math.round(cropArea.x)}, {Math.round(cropArea.y)})
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <Button
              onClick={handleCrop}
              disabled={isProcessing}
              className="flex-1 bg-blue-500 hover:bg-blue-600 text-white"
              data-testid="button-crop-download"
            >
              <Download className="mr-2 h-4 w-4" />
              {isProcessing ? "Cropping..." : "Crop & Download"}
            </Button>
            <Button
              variant="outline"
              onClick={onClose}
              className="px-6"
              data-testid="button-cancel-crop"
            >
              Cancel
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}