import { useState, useRef } from "react";
import { Image, Upload, Crop, Maximize, Minimize2, X, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { getImageInfo, formatFileSize, createImagePreview, revokeImagePreview, type ImageInfo } from "@/lib/image-utils";
import { useToast } from "@/hooks/use-toast";
import ImageCropper from "./image-cropper";
import ImageResizer from "./image-resizer";
import ImageCompressor from "./image-compressor";

type EditorMode = 'upload' | 'crop' | 'resize' | 'compress';

export default function ImageEditor() {
  const [mode, setMode] = useState<EditorMode>('upload');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [imageInfo, setImageInfo] = useState<ImageInfo | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      toast({
        title: "Invalid File Type",
        description: "Please upload image files only.",
        variant: "destructive",
      });
      return;
    }

    if (file.size > 50 * 1024 * 1024) { // 50MB limit
      toast({
        title: "File Too Large",
        description: "Please upload images smaller than 50MB.",
        variant: "destructive",
      });
      return;
    }

    try {
      const info = await getImageInfo(file);
      const preview = createImagePreview(file);
      
      if (previewUrl) {
        revokeImagePreview(previewUrl);
      }
      
      setSelectedFile(file);
      setImageInfo(info);
      setPreviewUrl(preview);
      
      toast({
        title: "Image Loaded",
        description: `${info.width} × ${info.height} • ${formatFileSize(info.size)}`,
      });
    } catch (error) {
      toast({
        title: "Load Error",
        description: "Failed to load image. Please try another file.",
        variant: "destructive",
      });
    }
  };

  const resetEditor = () => {
    if (previewUrl) {
      revokeImagePreview(previewUrl);
    }
    setSelectedFile(null);
    setImageInfo(null);
    setPreviewUrl(null);
    setMode('upload');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const renderModeContent = () => {
    if (!selectedFile || !imageInfo) {
      return null;
    }

    switch (mode) {
      case 'crop':
        return (
          <ImageCropper
            file={selectedFile}
            imageInfo={imageInfo}
            onClose={() => setMode('upload')}
          />
        );
      case 'resize':
        return (
          <ImageResizer
            file={selectedFile}
            imageInfo={imageInfo}
            onClose={() => setMode('upload')}
          />
        );
      case 'compress':
        return (
          <ImageCompressor
            file={selectedFile}
            imageInfo={imageInfo}
            onClose={() => setMode('upload')}
          />
        );
      default:
        return null;
    }
  };

  if (mode !== 'upload' && selectedFile && imageInfo) {
    return renderModeContent();
  }

  return (
    <Card className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-pink-500 to-pink-600 px-6 py-4">
        <div className="flex items-center space-x-2">
          <Image className="text-white text-xl" />
          <h3 className="text-xl font-semibold text-white">Image Editor</h3>
        </div>
        <p className="text-pink-100 text-sm mt-1">Crop, resize, and compress your images</p>
      </CardHeader>

      <CardContent className="p-6">
        <div className="space-y-6">
          {/* Upload Area */}
          <div 
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
              dragActive 
                ? 'border-pink-400 bg-pink-50' 
                : 'border-gray-300 hover:border-pink-400 hover:bg-gray-50'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <p className="text-lg font-medium text-gray-900 mb-2">Upload Image to Edit</p>
            <p className="text-sm text-gray-600 mb-4">
              Drag and drop an image here, or click to browse
            </p>
            <Button
              onClick={() => fileInputRef.current?.click()}
              className="bg-pink-500 hover:bg-pink-600 text-white"
              data-testid="button-upload-image-editor"
            >
              Choose Image
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileInput}
            />
            <p className="text-xs text-gray-500 mt-4">
              Supports: JPEG, PNG, GIF, BMP, WebP • Max size: 50MB
            </p>
          </div>

          {/* Image Preview and Controls */}
          {selectedFile && imageInfo && previewUrl && (
            <div className="space-y-6">
              {/* Image Preview */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium text-gray-900">Image Preview</h4>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={resetEditor}
                    className="text-gray-500 hover:text-gray-700"
                    data-testid="button-clear-image-editor"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                <div className="border rounded-lg p-4 bg-gray-50 text-center">
                  <img
                    src={previewUrl}
                    alt="Image preview"
                    className="max-w-full max-h-64 mx-auto border rounded"
                    data-testid="image-editor-preview"
                  />
                </div>
              </div>

              {/* Image Info */}
              <Alert>
                <Info className="h-4 w-4" />
                <AlertDescription>
                  <strong>{imageInfo.name}</strong> • {imageInfo.width} × {imageInfo.height} pixels • {formatFileSize(imageInfo.size)} • {imageInfo.type.split('/')[1].toUpperCase()}
                </AlertDescription>
              </Alert>

              {/* Editing Tools */}
              <div className="space-y-4">
                <h4 className="font-medium text-gray-900">Choose an editing tool:</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Button
                    onClick={() => setMode('crop')}
                    variant="outline"
                    className="p-6 h-auto flex flex-col items-center space-y-2 hover:bg-blue-50 hover:border-blue-300"
                    data-testid="button-open-cropper"
                  >
                    <Crop className="h-8 w-8 text-blue-500" />
                    <div className="text-center">
                      <div className="font-medium">Crop Image</div>
                      <div className="text-xs text-gray-500">Remove unwanted areas</div>
                    </div>
                  </Button>

                  <Button
                    onClick={() => setMode('resize')}
                    variant="outline"
                    className="p-6 h-auto flex flex-col items-center space-y-2 hover:bg-green-50 hover:border-green-300"
                    data-testid="button-open-resizer"
                  >
                    <Maximize className="h-8 w-8 text-green-500" />
                    <div className="text-center">
                      <div className="font-medium">Resize Image</div>
                      <div className="text-xs text-gray-500">Change dimensions</div>
                    </div>
                  </Button>

                  <Button
                    onClick={() => setMode('compress')}
                    variant="outline"
                    className="p-6 h-auto flex flex-col items-center space-y-2 hover:bg-purple-50 hover:border-purple-300"
                    data-testid="button-open-compressor"
                  >
                    <Minimize2 className="h-8 w-8 text-purple-500" />
                    <div className="text-center">
                      <div className="font-medium">Compress Image</div>
                      <div className="text-xs text-gray-500">Reduce file size</div>
                    </div>
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Feature Info */}
          {!selectedFile && (
            <Alert>
              <Info className="h-4 w-4" />
              <AlertDescription>
                <strong>Image Editor Features:</strong>
                <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
                  <li><strong>Crop:</strong> Remove unwanted parts and focus on specific areas</li>
                  <li><strong>Resize:</strong> Change dimensions for web, print, or social media</li>
                  <li><strong>Compress:</strong> Reduce file size while maintaining quality</li>
                </ul>
              </AlertDescription>
            </Alert>
          )}
        </div>
      </CardContent>
    </Card>
  );
}