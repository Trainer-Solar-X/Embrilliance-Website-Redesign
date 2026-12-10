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
  Type,
  Crown,
  Briefcase,
  Check,
  X
} from "lucide-react";
import { useNavigation } from "./AppRouter";

export function StitchArtistLevel3Page() {
  const { navigate } = useNavigation();

  const features = [
    {
      icon: <Type className="h-6 w-6 text-blue-500" />,
      title: "Font Creation & Publishing",
      description: "Create and publish your own embroidery fonts with professional typography tools and licensing."
    },
    {
      icon: <Crown className="h-6 w-6 text-purple-500" />,
      title: "Advanced Lettering Tools",
      description: "Professional text manipulation with custom baselines, envelopes, and advanced spacing controls."
    },
    {
      icon: <Briefcase className="h-6 w-6 text-green-500" />,
      title: "Commercial Licensing",
      description: "Full commercial license included for selling your created fonts and designs without restrictions."
    },
    {
      icon: <Layers className="h-6 w-6 text-orange-500" />,
      title: "Complete Vector Support",
      description: "Advanced vector editing and manipulation tools for complex artwork and design conversion."
    },
    {
      icon: <Settings className="h-6 w-6 text-red-500" />,
      title: "Professional Workflow",
      description: "Advanced automation, scripting, and batch processing for high-volume production environments."
    },
    {
      icon: <Star className="h-6 w-6 text-yellow-500" />,
      title: "Ultimate Digitizing Suite",
      description: "Every tool available in the StitchArtist lineup plus exclusive Level 3 professional features."
    }
  ];

  const systemRequirements = {
    windows: {
      os: "Windows 10/11",
      processor: "Intel i7 or equivalent",
      memory: "16 GB RAM minimum",
      storage: "2 GB available space",
      display: "1920x1080 minimum resolution"
    },
    mac: {
      os: "macOS 11.0 or later",
      processor: "Intel or Apple Silicon",
      memory: "16 GB RAM minimum", 
      storage: "2 GB available space",
      display: "1920x1080 minimum resolution"
    }
  };

  const tutorials = [
    {
      title: "Getting Started with StitchArtist Level 3",
      duration: "35 min",
      difficulty: "Advanced"
    },
    {
      title: "Creating Your First Font",
      duration: "45 min", 
      difficulty: "Advanced"
    },
    {
      title: "Advanced Typography Techniques",
      duration: "40 min",
      difficulty: "Expert"
    },
    {
      title: "Commercial Font Publishing",
      duration: "25 min",
      difficulty: "Advanced"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="py-8" style={{background: 'linear-gradient(to right, #f3e8ff, #faf5ff)'}}>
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
              <Badge className="mb-4" style={{backgroundColor: '#f3e8ff', color: 'var(--brand-purple)'}}>StitchArtist</Badge>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                StitchArtist Level 3
              </h1>
              <p className="text-xl text-gray-600 mb-6 max-w-2xl">
                The complete professional digitizing suite for commercial embroiderers and font designers. 
                Includes everything from Levels 1 & 2 plus font creation and advanced commercial tools.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="text-center sm:text-left">
                  <div className="text-3xl font-bold" style={{color: 'var(--brand-purple)'}}>$599</div>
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
                <Button size="lg" style={{backgroundColor: 'var(--brand-purple)'}} className="text-white hover:opacity-90">
                  <Download className="mr-2 h-5 w-5" />
                  Buy Now - $599
                </Button>
                <Button variant="outline" size="lg">
                  Try Free Demo
                </Button>
              </div>
            </div>

            <div className="lg:w-96">
              <div className="mb-6">
                <ImageWithFallback 
                  src="figma:asset/fd79c92f7b1be3844bc9bd3e4eaefe7c8de9f3a4.png"
                  alt="StitchArtist Level 3 - The ultimate digitizing suite for professional embroiderers, font designers, and commercial operations. Includes all Level 1 & 2 features plus font creation tools. $599 One-time purchase. Windows and macOS versions available."
                  className="w-full h-auto rounded-lg shadow-lg"
                />
              </div>
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="font-semibold mb-4">What's Included:</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    All Level 1 & 2 features
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Font creation & publishing
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Advanced lettering tools
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Commercial licensing included
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Complete vector support
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Professional workflow tools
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
                        <strong>StitchArtist Level 3</strong> is the ultimate digitizing suite for professional embroiderers, font designers, and commercial operations.
                      </p>
                      <p className="text-gray-600 mb-4">
                        Level 3 includes everything from Levels 1 and 2, plus powerful font creation tools that let you design and publish your own embroidery fonts.
                      </p>
                      <p className="text-gray-600 mb-4">
                        Perfect for commercial digitizers who need complete control over typography and want to expand into font creation and publishing.
                      </p>
                      <p className="text-gray-600 mb-4">
                        <strong>Exclusive Level 3 features include:</strong> Font creation and publishing tools, advanced lettering controls, complete commercial licensing, and professional workflow automation.
                      </p>
                      <p className="text-purple-600 font-medium">
                        StitchArtist Level 3 represents the pinnacle of embroidery digitizing software.
                      </p>
                    </div>
                    <div className="flex justify-center lg:justify-end">
                      <ImageWithFallback 
                        src="figma:asset/fd79c92f7b1be3844bc9bd3e4eaefe7c8de9f3a4.png"
                        alt="StitchArtist Level 3 interface showing font creation and publishing tools with professional workflow automation"
                        className="w-full max-w-sm h-auto rounded-lg shadow-md"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Font Creation */}
              <Card>
                <CardHeader>
                  <CardTitle>Font Creation & Publishing</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600">
                    Level 3's font creation tools allow you to design, test, and publish professional embroidery fonts.
                  </p>
                  <p className="text-gray-600">
                    Create fonts from scratch or convert existing vector fonts into embroidery format with advanced character mapping and spacing controls.
                  </p>
                  <p className="text-gray-600">
                    The built-in font publishing system includes commercial licensing, allowing you to sell your created fonts without additional fees.
                  </p>
                  <p className="text-gray-600">
                    Advanced typography tools provide precise control over character spacing, baseline adjustments, and font metrics.
                  </p>
                </CardContent>
              </Card>

              {/* Commercial Applications */}
              <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
                <CardHeader>
                  <CardTitle className="text-purple-800">Commercial Excellence</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-purple-700">
                    Level 3 provides everything needed for high-volume commercial embroidery operations and font publishing businesses.
                  </p>
                  <p className="text-purple-700">
                    Advanced automation tools streamline production workflows, while professional quality controls ensure consistent results across large orders.
                  </p>
                  <p className="text-purple-700">
                    The included commercial license covers all created content, making it perfect for businesses that want to sell fonts, designs, and services.
                  </p>
                </CardContent>
              </Card>

              {/* Upgrade Path */}
              <Card className="bg-gradient-to-r from-blue-50 to-green-50 border-blue-200">
                <CardHeader>
                  <CardTitle className="text-blue-800">Complete Solution</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-blue-700">
                    Level 3 includes every feature available in the StitchArtist product line, making it the definitive embroidery digitizing solution.
                  </p>
                  <p className="text-blue-700">
                    From basic hobby digitizing to professional font creation, Level 3 grows with your needs and supports any embroidery project.
                  </p>
                  <p className="text-blue-700">
                    Professional support and training resources help maximize your investment in the most advanced embroidery software available.
                  </p>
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
                  StitchArtist Level 3 is the complete professional solution, including all features from Levels 1 and 2 plus advanced commercial tools.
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

                  <Card>
                    <CardContent className="p-6">
                      <div className="text-center">
                        <h4 className="font-semibold mb-2">Level 2</h4>
                        <p className="text-sm text-gray-600 mb-4">Professional features</p>
                        <div className="text-2xl font-bold text-gray-700 mb-4">$399</div>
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

                  <Card className="border-2 border-purple-500 bg-purple-50">
                    <CardContent className="p-6">
                      <div className="text-center">
                        <h4 className="font-semibold text-purple-700 mb-2">Level 3</h4>
                        <p className="text-sm text-gray-600 mb-4">Complete professional suite</p>
                        <div className="text-2xl font-bold text-purple-600 mb-4">$599</div>
                        <ul className="text-sm text-left space-y-1">
                          <li>• Everything in Level 2</li>
                          <li>• Font creation & publishing</li>
                          <li>• Advanced lettering tools</li>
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
                <CardTitle>Why Choose Level 3?</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <div>
                    <h4 className="font-semibold mb-3">Font Creation</h4>
                    <p className="text-sm text-gray-600 mb-4">
                      Create and publish your own embroidery fonts with professional typography tools 
                      and commercial licensing included.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3">Complete Solution</h4>
                    <p className="text-sm text-gray-600 mb-4">
                      Every feature available in the StitchArtist lineup, making this the ultimate 
                      digitizing suite for any project.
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
                              <TableHead className="text-center font-semibold">Level 2</TableHead>
                              <TableHead className="text-center font-semibold bg-purple-100 text-purple-800">Level 3</TableHead>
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
                              <TableHead className="text-center font-semibold">Level 2</TableHead>
                              <TableHead className="text-center font-semibold bg-purple-100 text-purple-800">Level 3</TableHead>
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
                    <Type className="h-5 w-5 text-blue-500" />
                    Font Creation Studio
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="mb-4">
                    <div className="w-full h-48 bg-gray-50 rounded-lg flex items-center justify-center">
                      <span className="text-gray-400">Font Creation Interface</span>
                    </div>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500 mt-1">•</span>
                      Design and digitize custom embroidery fonts
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500 mt-1">•</span>
                      Convert vector fonts to embroidery format
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500 mt-1">•</span>
                      Professional character mapping and spacing
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Crown className="h-5 w-5 text-purple-500" />
                    Advanced Typography
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="mb-4">
                    <div className="w-full h-48 bg-gray-50 rounded-lg flex items-center justify-center">
                      <span className="text-gray-400">Typography Tools</span>
                    </div>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-start gap-2">
                      <span className="text-purple-500 mt-1">��</span>
                      Custom baseline creation and editing
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-500 mt-1">•</span>
                      Advanced text envelope controls
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-500 mt-1">•</span>
                      Professional kerning and spacing tools
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Professional Tools */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Professional Workflow Tools</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3">Automation & Scripting:</h4>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li>• Advanced batch processing capabilities</li>
                      <li>• Custom automation scripts</li>
                      <li>• Production workflow optimization</li>
                      <li>• Quality control automation</li>
                      <li>• Template-based design creation</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3">Commercial Features:</h4>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li>• Full commercial licensing included</li>
                      <li>• Font publishing and distribution tools</li>
                      <li>• Advanced file format support</li>
                      <li>• Professional documentation tools</li>
                      <li>• Customer file processing automation</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Exclusive Level 3 Features */}
            <Card>
              <CardHeader>
                <CardTitle>Exclusive Level 3 Features</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Type className="h-6 w-6 text-blue-600" />
                    </div>
                    <h4 className="font-semibold mb-2">Font Publishing</h4>
                    <p className="text-sm text-gray-600">
                      Create and sell your own embroidery fonts
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Crown className="h-6 w-6 text-purple-600" />
                    </div>
                    <h4 className="font-semibold mb-2">Advanced Typography</h4>
                    <p className="text-sm text-gray-600">
                      Professional text manipulation and control
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Briefcase className="h-6 w-6 text-green-600" />
                    </div>
                    <h4 className="font-semibold mb-2">Commercial License</h4>
                    <p className="text-sm text-gray-600">
                      Full rights to sell all created content
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Settings className="h-6 w-6 text-orange-600" />
                    </div>
                    <h4 className="font-semibold mb-2">Workflow Automation</h4>
                    <p className="text-sm text-gray-600">
                      Advanced scripting and batch processing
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