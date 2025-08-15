import { useState, useRef } from "react";
import { Upload, Crop, Info, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import ImageCropper from "@/components/image-editor/image-cropper";
import { getImageInfo, formatFileSize, createImagePreview, revokeImagePreview, type ImageInfo } from "@/lib/image-utils";
import { useToast } from "@/hooks/use-toast";

export default function ImageCropperPage() {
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

    if (file.size > 50 * 1024 * 1024) {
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
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  if (selectedFile && imageInfo) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="max-w-4xl mx-auto">
            <ImageCropper
              file={selectedFile}
              imageInfo={imageInfo}
              onClose={resetEditor}
            />
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Image Cropper</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Remove unwanted areas from your images and focus on what matters. Drag to reposition, adjust dimensions, and download your perfectly cropped image.
          </p>
        </div>

        {/* Upload Interface */}
        <div className="max-w-2xl mx-auto">
          <Card className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-4">
              <div className="flex items-center space-x-2">
                <Crop className="text-white text-xl" />
                <h3 className="text-xl font-semibold text-white">Upload Image to Crop</h3>
              </div>
            </CardHeader>

            <CardContent className="p-6">
              <div className="space-y-6">
                <div 
                  className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                    dragActive 
                      ? 'border-blue-400 bg-blue-50' 
                      : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'
                  }`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                >
                  <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  <p className="text-lg font-medium text-gray-900 mb-2">Upload Image to Crop</p>
                  <p className="text-sm text-gray-600 mb-4">
                    Drag and drop an image here, or click to browse
                  </p>
                  <Button
                    onClick={() => fileInputRef.current?.click()}
                    className="bg-blue-500 hover:bg-blue-600 text-white"
                    data-testid="button-upload-image-cropper"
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

                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Cropping Features:</strong>
                    <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
                      <li>Interactive crop area with drag-and-drop positioning</li>
                      <li>Precise dimension controls with pixel-level accuracy</li>
                      <li>Real-time preview with visual crop overlay</li>
                      <li>Download cropped image as PNG format</li>
                    </ul>
                  </AlertDescription>
                </Alert>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Information Section */}
        <div className="max-w-4xl mx-auto mt-12">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">About Image Cropping</h2>
            <div className="grid md:grid-cols-2 gap-6 text-sm text-gray-600">
              <div>
                <h3 className="font-medium text-gray-900 mb-2">When to Crop Images</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>Remove unwanted backgrounds or objects</li>
                  <li>Focus on the main subject</li>
                  <li>Fit specific aspect ratios for social media</li>
                  <li>Create thumbnails or profile pictures</li>
                  <li>Improve composition and framing</li>
                </ul>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Cropping Best Practices</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>Follow the rule of thirds for better composition</li>
                  <li>Keep important subjects away from edges</li>
                  <li>Maintain sufficient resolution for your use case</li>
                  <li>Consider the final display context</li>
                  <li>Preview before finalizing the crop</li>
                </ul>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Common Crop Ratios</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li><strong>1:1</strong> - Square (Instagram posts)</li>
                  <li><strong>16:9</strong> - Widescreen (YouTube thumbnails)</li>
                  <li><strong>4:3</strong> - Standard photo</li>
                  <li><strong>3:2</strong> - Classic 35mm format</li>
                  <li><strong>9:16</strong> - Portrait (Instagram stories)</li>
                </ul>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Technical Details</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>Canvas-based image processing</li>
                  <li>Lossless cropping operation</li>
                  <li>PNG output format for quality</li>
                  <li>Client-side processing (secure)</li>
                  <li>No server upload required</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}