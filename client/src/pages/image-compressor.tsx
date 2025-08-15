import { useState, useRef } from "react";
import { Upload, Minimize2, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import ImageCompressor from "@/components/image-editor/image-compressor";
import { getImageInfo, formatFileSize, createImagePreview, revokeImagePreview, type ImageInfo } from "@/lib/image-utils";
import { useToast } from "@/hooks/use-toast";

export default function ImageCompressorPage() {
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
            <ImageCompressor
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
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Image Compressor</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Reduce your image file sizes while maintaining quality. Choose compression levels, output formats, and preview results before downloading.
          </p>
        </div>

        {/* Upload Interface */}
        <div className="max-w-2xl mx-auto">
          <Card className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-purple-500 to-purple-600 px-6 py-4">
              <div className="flex items-center space-x-2">
                <Minimize2 className="text-white text-xl" />
                <h3 className="text-xl font-semibold text-white">Upload Image to Compress</h3>
              </div>
            </CardHeader>

            <CardContent className="p-6">
              <div className="space-y-6">
                <div 
                  className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                    dragActive 
                      ? 'border-purple-400 bg-purple-50' 
                      : 'border-gray-300 hover:border-purple-400 hover:bg-gray-50'
                  }`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                >
                  <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  <p className="text-lg font-medium text-gray-900 mb-2">Upload Image to Compress</p>
                  <p className="text-sm text-gray-600 mb-4">
                    Drag and drop an image here, or click to browse
                  </p>
                  <Button
                    onClick={() => fileInputRef.current?.click()}
                    className="bg-purple-500 hover:bg-purple-600 text-white"
                    data-testid="button-upload-image-compressor"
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
                    <strong>Compression Features:</strong>
                    <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
                      <li>Quality slider from 1-100% for fine control</li>
                      <li>Multiple output formats: JPEG, PNG, WebP</li>
                      <li>Compression presets for common use cases</li>
                      <li>Live preview and size estimation</li>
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
            <h2 className="text-xl font-semibold text-gray-900 mb-4">About Image Compression</h2>
            <div className="grid md:grid-cols-2 gap-6 text-sm text-gray-600">
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Why Compress Images?</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>Faster website loading times</li>
                  <li>Reduced bandwidth usage</li>
                  <li>Better mobile experience</li>
                  <li>Lower storage requirements</li>
                  <li>Improved SEO performance</li>
                </ul>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Compression Formats</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li><strong>JPEG:</strong> Best for photos, lossy compression</li>
                  <li><strong>PNG:</strong> Best for graphics, lossless with transparency</li>
                  <li><strong>WebP:</strong> Modern format, excellent compression</li>
                  <li><strong>Quality 85-95%:</strong> High quality, good compression</li>
                  <li><strong>Quality 60-80%:</strong> Balanced quality and size</li>
                </ul>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Compression Presets</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li><strong>Web Optimized:</strong> 85% quality, max 1920px</li>
                  <li><strong>High Quality:</strong> 95% quality, no resizing</li>
                  <li><strong>Balanced:</strong> 75% quality, max 1600px</li>
                  <li><strong>Small File:</strong> 60% quality, max 1200px</li>
                  <li><strong>Ultra Compressed:</strong> 40% quality, max 800px</li>
                </ul>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Best Practices</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>Use JPEG for photos and complex images</li>
                  <li>Use PNG for logos and simple graphics</li>
                  <li>Try WebP for modern browsers</li>
                  <li>Test different quality levels</li>
                  <li>Keep originals as backup</li>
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