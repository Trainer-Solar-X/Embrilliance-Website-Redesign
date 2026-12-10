import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { 
  ArrowLeft, 
  CheckCircle, 
  Download, 
  Monitor, 
  Apple, 
  Shield, 
  RefreshCw, 
  Star,
  Play,
  FileText,
  Users,
  Zap,
  Layers,
  Palette,
  Settings,
  Check,
  X
} from "lucide-react";
import { useNavigation } from "./AppRouter";

export function StitchArtistLevel2Page() {
  const { navigate } = useNavigation();

  const features = [
    {
      icon: <Zap className="h-6 w-6 text-yellow-500" />,
      title: "Advanced Digitizing Tools",
      description: "Professional-grade tools including alternating input and advanced satin stitches for precise control."
    },
    {
      icon: <Layers className="h-6 w-6 text-blue-500" />,
      title: "SVG Vector Art Import",
      description: "Import and convert vector graphics directly into embroidery designs with automatic digitizing."
    },
    {
      icon: <Settings className="h-6 w-6 text-green-500" />,
      title: "3D Foam Column Underlay",
      description: "Create professional 3D foam effects for raised embroidery with specialized underlay tools."
    },
    {
      icon: <Palette className="h-6 w-6 text-purple-500" />,
      title: "Advanced Fill Options",
      description: "Multiple fill types including tatami, contour, and motif fills with full customization control."
    },
    {
      icon: <FileText className="h-6 w-6 text-orange-500" />,
      title: "Logo Digitizing Tools",
      description: "Specialized tools for converting logos and complex artwork into high-quality embroidery."
    },
    {
      icon: <Star className="h-6 w-6 text-pink-500" />,
      title: "Production Features",
      description: "Batch processing, color sequencing, and other tools designed for commercial production work."
    }
  ];

  const systemRequirements = {
    windows: {
      os: "Windows 10/11",
      processor: "Intel i5 or equivalent",
      memory: "8 GB RAM minimum",
      storage: "1 GB available space",
      display: "1280x720 minimum resolution"
    },
    mac: {
      os: "macOS 10.15 or later",
      processor: "Intel or Apple Silicon",
      memory: "8 GB RAM minimum", 
      storage: "1 GB available space",
      display: "1280x720 minimum resolution"
    }
  };

  const tutorials = [
    {
      title: "Getting Started with StitchArtist Level 2",
      duration: "25 min",
      difficulty: "Intermediate"
    },
    {
      title: "Working with SVG Import",
      duration: "30 min", 
      difficulty: "Intermediate"
    },
    {
      title: "Advanced Satin Stitches",
      duration: "28 min",
      difficulty: "Intermediate"
    },
    {
      title: "3D Foam Techniques",
      duration: "20 min",
      difficulty: "Advanced"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="py-8" style={{background: 'linear-gradient(to right, #fef3e6, #fff4e6)'}}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Button 
            variant="ghost" 
            className="mb-4"
            onClick={() => navigate('products')}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Products
          </Button>
          
          <div className="flex flex-col lg:flex-row lg:items-center gap-8">
            <div className="flex-1">
              <Badge className="mb-4" style={{backgroundColor: '#fef3e6', color: 'var(--brand-orange)'}}>StitchArtist</Badge>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                StitchArtist Level 2
              </h1>
              <p className="text-xl text-gray-600 mb-6 max-w-2xl">
                Perfect for small business owners and intermediate digitizers who need professional features. 
                Includes all Level 1 tools plus advanced production capabilities.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="text-center sm:text-left">
                  <div className="text-3xl font-bold" style={{color: 'var(--brand-orange)'}}>$399</div>
                  <div className="text-sm text-gray-600">One-time purchase</div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Monitor className="h-5 w-5 text-gray-600" />
                    <span className="text-sm text-gray-600">Windows</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Apple className="h-5 w-5 text-gray-600" />
                    <span className="text-sm text-gray-600">macOS</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button size="lg" style={{backgroundColor: 'var(--brand-orange)'}} className="text-white hover:opacity-90">
                  <Download className="mr-2 h-5 w-5" />
                  Buy Now - $399
                </Button>
                <Button variant="outline" size="lg">
                  Try Free Demo
                </Button>
              </div>
            </div>

            <div className="lg:w-96">
              <div className="mb-6">
                <ImageWithFallback 
                  src="figma:asset/1d53336386ed404d061e95148ea56c7f85276d55.png"
                  alt="Embrilliance StitchArtist Level 2 - Create Designs from scratch. You can digitize! Mac and Windows versions included!"
                  className="w-full h-auto rounded-lg shadow-lg"
                />
              </div>
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="font-semibold mb-4">What's Included:</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    All Level 1 features
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Advanced satin stitches
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    SVG vector art import
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    3D foam column underlay
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Logo digitizing tools
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Advanced fill options
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    90-day money back guarantee
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Tabs defaultValue="description" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="description">Description</TabsTrigger>
            <TabsTrigger value="levels">Levels</TabsTrigger>
            <TabsTrigger value="tools">Tools</TabsTrigger>
            <TabsTrigger value="specs">Specs</TabsTrigger>
          </TabsList>

          <TabsContent value="description" className="mt-8">
            <div className="space-y-8">
              {/* Main Description */}
              <Card>
                <CardContent className="p-8">
                  <div className="grid lg:grid-cols-2 gap-8 items-center">
                    <div className="prose max-w-none">
                      <p className="text-lg text-gray-700 mb-6">
                        <strong>StitchArtist Level 2</strong> includes all Level 1 features plus advanced tools for professional digitizing and small business production.
                      </p>
                      <p className="text-gray-600 mb-4">
                        Level 2 adds the professional "alternating input method" used by commercial digitizers, plus SVG import capabilities for logo work.
                      </p>
                      <p className="text-gray-600 mb-4">
                        Perfect for embroiderers ready to take on custom logo work or expand their digitizing capabilities beyond basic designs.
                      </p>
                      <p className="text-gray-600 mb-4">
                        <strong>Additional capabilities include:</strong> Professional satin stitches, 3D foam underlay, advanced fills, SVG vector import, and specialized logo digitizing tools.
                      </p>
                      <p className="text-green-600 font-medium">
                        StitchArtist Level 2 bridges the gap between hobby and professional digitizing.
                      </p>
                    </div>
                    <div className="flex justify-center lg:justify-end">
                      <ImageWithFallback 
                        src="figma:asset/58cc7ce5eafc73d57e23c2b8fb6b50c5c0c54632.png"
                        alt="StitchArtist Level 2 interface showing advanced digitizing features with SVG import and professional satin stitches"
                        className="w-full max-w-sm h-auto rounded-lg shadow-md"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Professional Features */}
              <Card>
                <CardHeader>
                  <CardTitle>Professional Features</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600">
                    Level 2 introduces professional digitizing methods used in commercial embroidery production.
                  </p>
                  <p className="text-gray-600">
                    The alternating input method allows for precise control over stitch direction and density, essential for high-quality logo work.
                  </p>
                  <p className="text-gray-600">
                    SVG import capabilities mean you can work directly with vector artwork from graphic designers, automatically converting paths to embroidery objects.
                  </p>
                  <p className="text-gray-600">
                    3D foam underlay support opens up new creative possibilities for raised embroidery effects on caps and garments.
                  </p>
                </CardContent>
              </Card>

              {/* Business Applications */}
              <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
                <CardHeader>
                  <CardTitle className="text-green-800">Perfect for Small Business</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-green-700">
                    Level 2 provides the tools needed to handle customer logo work and custom embroidery projects professionally.
                  </p>
                  <p className="text-green-700">
                    Advanced satin stitches ensure your lettering and borders look crisp and professional, while SVG import speeds up the digitizing process.
                  </p>
                  <p className="text-green-700">
                    The production features help manage larger projects and maintain consistent quality across multiple items.
                  </p>
                </CardContent>
              </Card>

              {/* Ready for Level 3? */}
              <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
                <CardHeader>
                  <CardTitle className="text-purple-800">Ready for Level 3?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-purple-700">
                    When you're ready for font creation and the most advanced digitizing tools, Level 3 awaits with professional font development capabilities.
                  </p>
                  <p className="text-purple-700">
                    Level 3 includes everything in Level 2 plus font creation tools, advanced lettering features, and complete commercial licensing.
                  </p>
                  <div className="flex gap-4 mt-6">
                    <Button 
                      variant="outline" 
                      className="text-purple-700 border-purple-300 hover:bg-purple-100"
                      onClick={() => navigate('stitchartist-level-3')}
                    >
                      Learn About Level 3
                    </Button>
                    <Button 
                      variant="outline" 
                      className="text-purple-700 border-purple-300 hover:bg-purple-100"
                      onClick={() => navigate('products')}
                    >
                      Compare All Levels
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="levels" className="mt-8">
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>StitchArtist Product Line</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-6">
                  StitchArtist Level 2 builds on Level 1 with professional features for small business and advanced hobby use.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Card>
                    <CardContent className="p-6">
                      <div className="text-center">
                        <h4 className="font-semibold mb-2">Level 1</h4>
                        <p className="text-sm text-gray-600 mb-4">Perfect for beginners</p>
                        <div className="text-2xl font-bold text-gray-700 mb-4">$149</div>
                        <ul className="text-sm text-left space-y-1">
                          <li>• Basic digitizing tools</li>
                          <li>• Automated shapes</li>
                          <li>• Simple fills</li>
                          <li>• Applique creation</li>
                          <li>• Running stitches</li>
                        </ul>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-2 border-green-500 bg-green-50">
                    <CardContent className="p-6">
                      <div className="text-center">
                        <h4 className="font-semibold text-green-700 mb-2">Level 2</h4>
                        <p className="text-sm text-gray-600 mb-4">Professional features</p>
                        <div className="text-2xl font-bold text-green-600 mb-4">$399</div>
                        <ul className="text-sm text-left space-y-1">
                          <li>• Everything in Level 1</li>
                          <li>• Advanced satin stitches</li>
                          <li>• SVG vector art import</li>
                          <li>• 3D Foam column underlay</li>
                          <li>• Logo digitizing tools</li>
                        </ul>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="text-center">
                        <h4 className="font-semibold mb-2">Level 3</h4>
                        <p className="text-sm text-gray-600 mb-4">Complete professional suite</p>
                        <div className="text-2xl font-bold text-gray-700 mb-4">$599</div>
                        <ul className="text-sm text-left space-y-1">
                          <li>• Everything in Level 2</li>
                          <li>• Font creation tools</li>
                          <li>• Advanced lettering</li>
                          <li>• Commercial licensing</li>
                          <li>• Complete vector support</li>
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Why Choose Level 2?</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <div>
                    <h4 className="font-semibold mb-3">Professional Results</h4>
                    <p className="text-sm text-gray-600 mb-4">
                      Advanced satin stitches and alternating input provide the precision needed for 
                      professional-quality embroidery work.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3">Business Ready</h4>
                    <p className="text-sm text-gray-600 mb-4">
                      SVG import and logo digitizing tools make it easy to handle customer artwork 
                      and expand your business offerings.
                    </p>
                  </div>
                </div>

                {/* Feature Comparison Chart */}
                <div className="mt-8">
                  <h5 className="text-lg font-semibold text-gray-900 mb-4">
                    Complete Feature Comparison
                  </h5>
                  
                  <Tabs defaultValue="stitches" className="w-full">
                    <TabsList className="grid w-full grid-cols-2 mb-6">
                      <TabsTrigger value="stitches">Stitch Types</TabsTrigger>
                      <TabsTrigger value="tools">Tools & Methods</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="stitches">
                      <div className="bg-white rounded-lg p-4 overflow-x-auto border">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead className="font-semibold">Stitch Type</TableHead>
                              <TableHead className="text-center font-semibold">Level 1</TableHead>
                              <TableHead className="text-center font-semibold bg-green-100 text-green-800">Level 2</TableHead>
                              <TableHead className="text-center font-semibold">Level 3</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {[
                              ["Line (no stitches)", true, true, true],
                              ["Manual", true, true, true],
                              ["Run (7 styles)", true, true, true],
                              ["Fill", true, true, true],
                              ["Satin Border", true, true, true],
                              ["Satin Column (auto-incline)", true, true, true],
                              ["Applique", true, true, true],
                              ["Stipple", true, true, true],
                              ["Motif Run", true, true, true],
                              ["Motif Fill", true, true, true],
                              ["Cross Stitch", true, true, true],
                              ["Freestanding Background", true, true, true],
                              ["Satin Column (inclines)", false, true, true],
                              ["Candlewicking, French Knot", false, true, true],
                              ["Contour (echo) 3 styles", false, true, true],
                              ["Satin Contour", false, true, true],
                              ["Satin Freestanding", false, true, true],
                              ["Satin 3D Foam Auto-Underlay", false, true, true],
                              ["Fringe", false, true, true],
                              ["3, 5 Pass Whip", false, true, true],
                              ["Curved Fill/Curved Motif Fill", false, true, true],
                              ["Gradient Fill (& curved mode)", false, true, true],
                              ["Feathered Fill (& curved mode)", false, true, true],
                              ["Fill Embossing", false, true, true],
                              ["Motif Run (gradient)", false, true, true],
                              ["Eyelets, Single and Run", false, false, true],
                              ["User-defined Motifs", false, false, true],
                              ["User-defined Embossing", false, false, true],
                              ["Carving Lines", false, false, true],
                              ["Break lines", false, false, true],
                              ["Patch Edge (Faux Overlock)", false, false, true]
                            ].map(([feature, level1, level2, level3], index) => (
                              <TableRow key={index} className={index % 2 === 0 ? "bg-gray-50" : ""}>
                                <TableCell className="font-medium">{feature as string}</TableCell>
                                <TableCell className="text-center">
                                  {level1 ? (
                                    <Check className="w-5 h-5 text-green-600 mx-auto" />
                                  ) : (
                                    <X className="w-5 h-5 text-gray-400 mx-auto" />
                                  )}
                                </TableCell>
                                <TableCell className="text-center">
                                  {level2 ? (
                                    <Check className="w-5 h-5 text-green-600 mx-auto" />
                                  ) : (
                                    <X className="w-5 h-5 text-gray-400 mx-auto" />
                                  )}
                                </TableCell>
                                <TableCell className="text-center">
                                  {level3 ? (
                                    <Check className="w-5 h-5 text-green-600 mx-auto" />
                                  ) : (
                                    <X className="w-5 h-5 text-gray-400 mx-auto" />
                                  )}
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                    </TabsContent>
                    
                    <TabsContent value="tools">
                      <div className="bg-white rounded-lg p-4 overflow-x-auto border">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead className="font-semibold">Tool/Method</TableHead>
                              <TableHead className="text-center font-semibold">Level 1</TableHead>
                              <TableHead className="text-center font-semibold bg-green-100 text-green-800">Level 2</TableHead>
                              <TableHead className="text-center font-semibold">Level 3</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {[
                              ["Points", true, true, true],
                              ["Freehand", true, true, true],
                              ["Magic Wand w/ sensitivity control (live)", true, true, true],
                              ["Spline/Bezier property", true, true, true],
                              ["Holes", true, true, true],
                              ["Control tie in/out on all objects", true, true, true],
                              ["Control underlay", true, true, true],
                              ["Applique fabric simulation", true, true, true],
                              ["Photo-in-applique", true, true, true],
                              ["Save cut-files; SVG, Silhouette, Scan 'n Cut", true, true, true],
                              ["Save design image", true, true, true],
                              ["Use TrueType as art", true, true, true],
                              ["Adjust Entry / Exit", true, true, true],
                              ["Auto Entry / Exit", true, true, true],
                              ["Auto sequencing", true, true, true],
                              ["Auto sequence by color", true, true, true],
                              ["Project Advisor", true, true, true],
                              ["Designer 1 Disk Utility", true, true, true],
                              ["Thread/Palette creator", true, true, true],
                              ["Multiple Designs per page", true, true, true],
                              ["Inclines", false, true, true],
                              ["Bezier input", false, true, true],
                              ["Column inputs A/B, L/R", false, true, true],
                              ["Continuous visualizer", false, true, true],
                              ["Color Sort (Native Objects)", false, false, true],
                              ["Sequence Mode", false, false, true],
                              ["Quick Styles", false, false, true],
                              ["StyleSheets", false, false, true],
                              ["Magic Wand for Line Areas", false, false, true],
                              ["Auto-Outline Stitches", false, false, true],
                              ["Inflate / Deflate", false, false, true],
                              ["Reconstruct Outlines", false, false, true],
                              ["Path Operations: CUT", false, false, true],
                              ["Path Operations: AND", false, false, true],
                              ["Path Operations: UNION", false, false, true],
                              ["Path Operations: Flatten", false, false, true],
                              ["Branching with subpaths", false, false, true],
                              ["Import .EMF/.WMF and some .ai files", false, false, true],
                              ["Export as vector: .svg, .studio, .fcm", false, false, true],
                              ["Delayed Generation", false, false, true],
                              ["Settable default point input", false, false, true],
                              ["Toggle Auto-Scroll", false, false, true]
                            ].map(([feature, level1, level2, level3], index) => (
                              <TableRow key={index} className={index % 2 === 0 ? "bg-gray-50" : ""}>
                                <TableCell className="font-medium">{feature as string}</TableCell>
                                <TableCell className="text-center">
                                  {level1 ? (
                                    <Check className="w-5 h-5 text-green-600 mx-auto" />
                                  ) : (
                                    <X className="w-5 h-5 text-gray-400 mx-auto" />
                                  )}
                                </TableCell>
                                <TableCell className="text-center">
                                  {level2 ? (
                                    <Check className="w-5 h-5 text-green-600 mx-auto" />
                                  ) : (
                                    <X className="w-5 h-5 text-gray-400 mx-auto" />
                                  )}
                                </TableCell>
                                <TableCell className="text-center">
                                  {level3 ? (
                                    <Check className="w-5 h-5 text-green-600 mx-auto" />
                                  ) : (
                                    <X className="w-5 h-5 text-gray-400 mx-auto" />
                                  )}
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                    </TabsContent>
                  </Tabs>
                  
                  {/* View Other Software Button */}
                  <div className="text-center mt-6">
                    <button 
                      onClick={() => navigate('products')}
                      className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white py-3 px-8 rounded-lg transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
                    >
                      View Other Software
                    </button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="tools" className="mt-8">
            {/* Main Feature Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Layers className="h-5 w-5 text-blue-500" />
                    SVG Vector Import
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="mb-4">
                    <div className="w-full h-48 bg-gray-50 rounded-lg flex items-center justify-center">
                      <span className="text-gray-400">SVG Import Interface</span>
                    </div>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500 mt-1">•</span>
                      Direct import of vector artwork from design software
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500 mt-1">•</span>
                      Automatic conversion of paths to embroidery objects
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500 mt-1">•</span>
                      Maintains original design proportions and accuracy
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="h-5 w-5 text-green-500" />
                    3D Foam Effects
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="mb-4">
                    <div className="w-full h-48 bg-gray-50 rounded-lg flex items-center justify-center">
                      <span className="text-gray-400">3D Foam Examples</span>
                    </div>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-start gap-2">
                      <span className="text-green-500 mt-1">•</span>
                      Specialized underlay for 3D foam effects
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-500 mt-1">•</span>
                      Perfect for caps and raised embroidery
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-500 mt-1">•</span>
                      Automatic compensation for foam thickness
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Advanced Tools */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Advanced Digitizing Tools</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3">Professional Satin Stitches:</h4>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li>• Alternating input method for precise control</li>
                      <li>• Variable width satin columns</li>
                      <li>• Smooth curves and corners</li>
                      <li>• Advanced underlay options</li>
                      <li>• Professional letter quality</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3">Advanced Fill Options:</h4>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li>• Multiple fill patterns and textures</li>
                      <li>• Contour and tatami fills</li>
                      <li>• Motif fill patterns</li>
                      <li>• Custom density controls</li>
                      <li>• Pattern scaling and rotation</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Production Features */}
            <Card>
              <CardHeader>
                <CardTitle>Production Features</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <FileText className="h-6 w-6 text-orange-600" />
                    </div>
                    <h4 className="font-semibold mb-2">Batch Processing</h4>
                    <p className="text-sm text-gray-600">
                      Process multiple designs with consistent settings
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Palette className="h-6 w-6 text-green-600" />
                    </div>
                    <h4 className="font-semibold mb-2">Color Sequencing</h4>
                    <p className="text-sm text-gray-600">
                      Optimize thread color changes for production efficiency
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Users className="h-6 w-6 text-purple-600" />
                    </div>
                    <h4 className="font-semibold mb-2">Quality Control</h4>
                    <p className="text-sm text-gray-600">
                      Advanced preview and analysis tools
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Zap className="h-6 w-6 text-pink-600" />
                    </div>
                    <h4 className="font-semibold mb-2">Format Support</h4>
                    <p className="text-sm text-gray-600">
                      Extended format support for commercial machines
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="specs" className="mt-8">
            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Monitor className="h-5 w-5" />
                    Windows Requirements
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <span className="font-medium">Operating System:</span>
                    <span className="ml-2 text-gray-600">{systemRequirements.windows.os}</span>
                  </div>
                  <div>
                    <span className="font-medium">Processor:</span>
                    <span className="ml-2 text-gray-600">{systemRequirements.windows.processor}</span>
                  </div>
                  <div>
                    <span className="font-medium">Memory:</span>
                    <span className="ml-2 text-gray-600">{systemRequirements.windows.memory}</span>
                  </div>
                  <div>
                    <span className="font-medium">Storage:</span>
                    <span className="ml-2 text-gray-600">{systemRequirements.windows.storage}</span>
                  </div>
                  <div>
                    <span className="font-medium">Display:</span>
                    <span className="ml-2 text-gray-600">{systemRequirements.windows.display}</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Apple className="h-5 w-5" />
                    macOS Requirements
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <span className="font-medium">Operating System:</span>
                    <span className="ml-2 text-gray-600">{systemRequirements.mac.os}</span>
                  </div>
                  <div>
                    <span className="font-medium">Processor:</span>
                    <span className="ml-2 text-gray-600">{systemRequirements.mac.processor}</span>
                  </div>
                  <div>
                    <span className="font-medium">Memory:</span>
                    <span className="ml-2 text-gray-600">{systemRequirements.mac.memory}</span>
                  </div>
                  <div>
                    <span className="font-medium">Storage:</span>
                    <span className="ml-2 text-gray-600">{systemRequirements.mac.storage}</span>
                  </div>
                  <div>
                    <span className="font-medium">Display:</span>
                    <span className="ml-2 text-gray-600">{systemRequirements.mac.display}</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="mt-8">
              <CardHeader>
                <CardTitle>Additional Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <Shield className="h-8 w-8 text-green-500 mx-auto mb-2" />
                    <h4 className="font-semibold">No Dongles</h4>
                    <p className="text-sm text-gray-600">Simple software activation without hardware requirements</p>
                  </div>
                  <div className="text-center">
                    <RefreshCw className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                    <h4 className="font-semibold">Both Platforms</h4>
                    <p className="text-sm text-gray-600">Windows and Mac versions included with single purchase</p>
                  </div>
                  <div className="text-center">
                    <Users className="h-8 w-8 text-purple-500 mx-auto mb-2" />
                    <h4 className="font-semibold">Multiple Computers</h4>
                    <p className="text-sm text-gray-600">Install on all your computers with no additional licenses</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

        </Tabs>
      </div>
    </div>
  );
}