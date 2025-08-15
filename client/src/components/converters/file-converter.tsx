import { useState, useRef } from "react";
import { FileText, Image, Upload, Download, X, Share, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";

interface FileConversion {
  id: string;
  originalName: string;
  convertedName: string;
  originalFormat: string;
  targetFormat: string;
  status: 'uploading' | 'converting' | 'completed' | 'error';
  progress: number;
  downloadUrl?: string;
  error?: string;
}

export default function FileConverter() {
  const [conversions, setConversions] = useState<FileConversion[]>([]);
  const [dragActive, setDragActive] = useState({ pdf: false, image: false });
  const pdfInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleDrag = (e: React.DragEvent, type: 'pdf' | 'image') => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(prev => ({ ...prev, [type]: true }));
    } else if (e.type === "dragleave") {
      setDragActive(prev => ({ ...prev, [type]: false }));
    }
  };

  const handleDrop = (e: React.DragEvent, type: 'pdf' | 'image') => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(prev => ({ ...prev, [type]: false }));
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(Array.from(e.dataTransfer.files), type);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>, type: 'pdf' | 'image') => {
    if (e.target.files) {
      handleFiles(Array.from(e.target.files), type);
    }
  };

  const handleFiles = (files: File[], type: 'pdf' | 'image') => {
    files.forEach(file => {
      const validTypes = type === 'pdf' 
        ? ['application/pdf']
        : ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/bmp', 'image/webp'];

      if (!validTypes.includes(file.type)) {
        toast({
          title: "Invalid File Type",
          description: `Please upload ${type === 'pdf' ? 'PDF files' : 'image files'} only.`,
          variant: "destructive",
        });
        return;
      }

      const conversion: FileConversion = {
        id: `${Date.now()}-${Math.random()}`,
        originalName: file.name,
        convertedName: type === 'pdf' 
          ? file.name.replace('.pdf', '.docx')
          : file.name.replace(/\.(jpeg|jpg|gif|bmp|webp)$/i, '.png'),
        originalFormat: file.type,
        targetFormat: type === 'pdf' ? 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' : 'image/png',
        status: 'uploading',
        progress: 0,
      };

      setConversions(prev => [...prev, conversion]);
      simulateConversion(conversion);
    });
  };

  const simulateConversion = (conversion: FileConversion) => {
    // Simulate upload progress
    const uploadInterval = setInterval(() => {
      setConversions(prev => prev.map(c => 
        c.id === conversion.id 
          ? { ...c, progress: Math.min(c.progress + 10, 100) }
          : c
      ));
    }, 200);

    setTimeout(() => {
      clearInterval(uploadInterval);
      setConversions(prev => prev.map(c => 
        c.id === conversion.id 
          ? { ...c, status: 'converting', progress: 0 }
          : c
      ));

      // Simulate conversion progress
      const convertInterval = setInterval(() => {
        setConversions(prev => prev.map(c => 
          c.id === conversion.id 
            ? { ...c, progress: Math.min(c.progress + 8, 100) }
            : c
        ));
      }, 300);

      setTimeout(() => {
        clearInterval(convertInterval);
        
        // Randomly simulate success or error for demonstration
        const isSuccess = Math.random() > 0.2; // 80% success rate
        
        setConversions(prev => prev.map(c => 
          c.id === conversion.id 
            ? { 
                ...c, 
                status: isSuccess ? 'completed' : 'error',
                progress: 100,
                downloadUrl: isSuccess ? URL.createObjectURL(new Blob(['Demo converted file'], { type: c.targetFormat })) : undefined,
                error: !isSuccess ? 'Conversion failed. Please try again.' : undefined
              }
            : c
        ));

        if (isSuccess) {
          toast({
            title: "Conversion Complete",
            description: `${conversion.originalName} has been converted successfully.`,
          });
        }
      }, 3000);
    }, 2000);
  };

  const downloadFile = (conversion: FileConversion) => {
    if (conversion.downloadUrl) {
      const link = document.createElement('a');
      link.href = conversion.downloadUrl;
      link.download = conversion.convertedName;
      link.click();
    }
  };

  const removeConversion = (id: string) => {
    setConversions(prev => prev.filter(c => c.id !== id));
  };

  const shareConversion = (conversion: FileConversion) => {
    const text = `File Conversion Complete!\nOriginal: ${conversion.originalName}\nConverted: ${conversion.convertedName}`;
    
    if (navigator.share) {
      navigator.share({
        title: 'File Conversion Complete',
        text: text,
      });
    } else {
      navigator.clipboard.writeText(text);
      toast({
        title: "Details Copied",
        description: "Conversion details have been copied to clipboard",
      });
    }
  };

  return (
    <Card className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-4">
        <div className="flex items-center space-x-2">
          <FileText className="text-white text-xl" />
          <h3 className="text-xl font-semibold text-white">File Converter</h3>
        </div>
        <p className="text-orange-100 text-sm mt-1">Convert PDF to Word and images to PNG</p>
      </CardHeader>

      <CardContent className="p-6">
        <Tabs defaultValue="pdf" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="pdf" className="flex items-center space-x-1">
              <FileText className="h-4 w-4" />
              <span>PDF to Word</span>
            </TabsTrigger>
            <TabsTrigger value="image" className="flex items-center space-x-1">
              <Image className="h-4 w-4" />
              <span>Image to PNG</span>
            </TabsTrigger>
          </TabsList>

          {/* PDF to Word Converter */}
          <TabsContent value="pdf" className="space-y-6">
            <div 
              className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                dragActive.pdf 
                  ? 'border-orange-400 bg-orange-50' 
                  : 'border-gray-300 hover:border-orange-400 hover:bg-gray-50'
              }`}
              onDragEnter={(e) => handleDrag(e, 'pdf')}
              onDragLeave={(e) => handleDrag(e, 'pdf')}
              onDragOver={(e) => handleDrag(e, 'pdf')}
              onDrop={(e) => handleDrop(e, 'pdf')}
            >
              <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
              <p className="text-lg font-medium text-gray-900 mb-2">Upload PDF Files</p>
              <p className="text-sm text-gray-600 mb-4">
                Drag and drop PDF files here, or click to browse
              </p>
              <Button
                onClick={() => pdfInputRef.current?.click()}
                className="bg-orange-500 hover:bg-orange-600 text-white"
                data-testid="button-upload-pdf"
              >
                Choose PDF Files
              </Button>
              <input
                ref={pdfInputRef}
                type="file"
                multiple
                accept=".pdf"
                className="hidden"
                onChange={(e) => handleFileInput(e, 'pdf')}
              />
            </div>

            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                This is a demonstration feature. In a production environment, PDF to Word conversion would require server-side processing with specialized libraries.
              </AlertDescription>
            </Alert>
          </TabsContent>

          {/* Image to PNG Converter */}
          <TabsContent value="image" className="space-y-6">
            <div 
              className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                dragActive.image 
                  ? 'border-orange-400 bg-orange-50' 
                  : 'border-gray-300 hover:border-orange-400 hover:bg-gray-50'
              }`}
              onDragEnter={(e) => handleDrag(e, 'image')}
              onDragLeave={(e) => handleDrag(e, 'image')}
              onDragOver={(e) => handleDrag(e, 'image')}
              onDrop={(e) => handleDrop(e, 'image')}
            >
              <Image className="mx-auto h-12 w-12 text-gray-400 mb-4" />
              <p className="text-lg font-medium text-gray-900 mb-2">Upload Image Files</p>
              <p className="text-sm text-gray-600 mb-4">
                Drag and drop images here, or click to browse
              </p>
              <Button
                onClick={() => imageInputRef.current?.click()}
                className="bg-orange-500 hover:bg-orange-600 text-white"
                data-testid="button-upload-image"
              >
                Choose Image Files
              </Button>
              <input
                ref={imageInputRef}
                type="file"
                multiple
                accept="image/*"
                className="hidden"
                onChange={(e) => handleFileInput(e, 'image')}
              />
            </div>

            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                Supports JPEG, JPG, GIF, BMP, and WebP formats. All images will be converted to PNG format.
              </AlertDescription>
            </Alert>
          </TabsContent>
        </Tabs>

        {/* Conversion Results */}
        {conversions.length > 0 && (
          <div className="mt-8 space-y-4">
            <h4 className="font-semibold text-gray-900">Conversion Queue</h4>
            {conversions.map((conversion) => (
              <div key={conversion.id} className="p-4 border rounded-lg bg-gray-50" data-testid={`conversion-${conversion.id}`}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {conversion.originalName} → {conversion.convertedName}
                    </p>
                    <p className="text-xs text-gray-500 capitalize">
                      Status: {conversion.status}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeConversion(conversion.id)}
                    className="text-gray-400 hover:text-gray-600"
                    data-testid={`button-remove-conversion-${conversion.id}`}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>

                {(conversion.status === 'uploading' || conversion.status === 'converting') && (
                  <div className="space-y-2">
                    <Progress value={conversion.progress} className="w-full" />
                    <p className="text-xs text-gray-500">
                      {conversion.status === 'uploading' ? 'Uploading...' : 'Converting...'} {conversion.progress}%
                    </p>
                  </div>
                )}

                {conversion.status === 'completed' && (
                  <div className="flex space-x-2">
                    <Button
                      size="sm"
                      onClick={() => downloadFile(conversion)}
                      className="bg-green-500 hover:bg-green-600 text-white"
                      data-testid={`button-download-${conversion.id}`}
                    >
                      <Download className="mr-1 h-3 w-3" />
                      Download
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => shareConversion(conversion)}
                      className="text-green-600 hover:text-green-700"
                      data-testid={`button-share-conversion-${conversion.id}`}
                    >
                      <Share className="mr-1 h-3 w-3" />
                      Share
                    </Button>
                  </div>
                )}

                {conversion.status === 'error' && (
                  <div className="mt-2">
                    <p className="text-sm text-red-600">{conversion.error}</p>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => simulateConversion(conversion)}
                      className="mt-2 text-red-600 border-red-600 hover:bg-red-50"
                      data-testid={`button-retry-${conversion.id}`}
                    >
                      Retry Conversion
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}