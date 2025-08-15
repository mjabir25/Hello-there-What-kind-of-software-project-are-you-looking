import { useState, useRef } from "react";
import { Upload, Maximize, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import ImageResizer from "@/components/image-editor/image-resizer";
import { getImageInfo, formatFileSize, createImagePreview, revokeImagePreview, type ImageInfo } from "@/lib/image-utils";
import { useToast } from "@/hooks/use-toast";

export default function ImageResizerPage() {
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
            <ImageResizer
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
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Image Resizer</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Change your image dimensions for web, print, or social media. Choose from presets or set custom dimensions with aspect ratio control.
          </p>
        </div>

        {/* Upload Interface */}
        <div className="max-w-2xl mx-auto">
          <Card className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-green-500 to-green-600 px-6 py-4">
              <div className="flex items-center space-x-2">
                <Maximize className="text-white text-xl" />
                <h3 className="text-xl font-semibold text-white">Upload Image to Resize</h3>
              </div>
            </CardHeader>

            <CardContent className="p-6">
              <div className="space-y-6">
                <div 
                  className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                    dragActive 
                      ? 'border-green-400 bg-green-50' 
                      : 'border-gray-300 hover:border-green-400 hover:bg-gray-50'
                  }`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                >
                  <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  <p className="text-lg font-medium text-gray-900 mb-2">Upload Image to Resize</p>
                  <p className="text-sm text-gray-600 mb-4">
                    Drag and drop an image here, or click to browse
                  </p>
                  <Button
                    onClick={() => fileInputRef.current?.click()}
                    className="bg-green-500 hover:bg-green-600 text-white"
                    data-testid="button-upload-image-resizer"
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
                    <strong>Resizing Features:</strong>
                    <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
                      <li>Quick presets for social media and common formats</li>
                      <li>Custom dimensions with aspect ratio lock</li>
                      <li>Live preview before final resize</li>
                      <li>Estimated file size changes</li>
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
            <h2 className="text-xl font-semibold text-gray-900 mb-4">About Image Resizing</h2>
            <div className="grid md:grid-cols-2 gap-6 text-sm text-gray-600">
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Common Use Cases</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>Social media profile pictures and posts</li>
                  <li>Website headers and banners</li>
                  <li>Print materials and brochures</li>
                  <li>Email newsletters and signatures</li>
                  <li>Product catalog images</li>
                </ul>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Social Media Sizes</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li><strong>Instagram:</strong> 1080×1080 (square), 1080×1920 (story)</li>
                  <li><strong>Facebook:</strong> 1200×630 (cover), 1200×675 (post)</li>
                  <li><strong>Twitter:</strong> 1500×500 (header), 1024×512 (card)</li>
                  <li><strong>YouTube:</strong> 1280×720 (thumbnail)</li>
                  <li><strong>LinkedIn:</strong> 1200×627 (post)</li>
                </ul>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Resolution Guidelines</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li><strong>Web:</strong> 72-96 DPI, optimized for speed</li>
                  <li><strong>Print:</strong> 300 DPI for professional quality</li>
                  <li><strong>Mobile:</strong> Consider retina displays (2x)</li>
                  <li><strong>Email:</strong> Keep under 600px width</li>
                  <li><strong>Archive:</strong> Keep original resolution</li>
                </ul>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Best Practices</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>Always resize from larger to smaller</li>
                  <li>Maintain aspect ratio to avoid distortion</li>
                  <li>Use PNG for images with transparency</li>
                  <li>Consider file size for web usage</li>
                  <li>Keep backup of original images</li>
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