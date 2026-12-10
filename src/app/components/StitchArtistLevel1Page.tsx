import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ImageGalleryLightbox } from "./ImageGalleryLightbox";
import stitchArtistLevel1Image from "figma:asset/8dfa325adfc512fbf9acd7de9c42423ebeec3977.png";
import freestandingBackgroundImage from "figma:asset/e6801ac46e233e204940367e0a2e37cc6659968e.png";
import toolsPropertiesImage from "figma:asset/bdc9cb01a6c5990687e2a2eff3fb5f3eec56c9bd.png";
import crossStitchImage from "figma:asset/807d562c5a4a91f6052e8ec361464be7bdd34973.png";
import screenshotImage1 from "figma:asset/dff1ca97b54b72cc7f7fd716a374a458a6f22fb6.png";
import screenshotImage2 from "figma:asset/4bc3d1f8f8519dd9ae42ae8ae4c4e8f6c01591ed.png";
import screenshotImage3 from "figma:asset/e70dc71f9cffc44415b7c306af06fd27047bd638.png";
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
  Check,
  X
} from "lucide-react";
import { useNavigation } from "./AppRouter";

export function StitchArtistLevel1Page() {
  const { navigate } = useNavigation();
  
  // Lightbox state
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  // Screenshot images data for lightbox
  const screenshotImages = [
    {
      id: 1,
      src: screenshotImage1,
      alt: "StitchArtist Level 1 interface showing more sleeps embroidery design",
      title: "Main Interface - Design Creation"
    },
    {
      id: 2,
      src: screenshotImage2,
      alt: "StitchArtist Level 1 showing applique design features",
      title: "Applique Design Features"
    },
    {
      id: 3,
      src: screenshotImage3,
      alt: "StitchArtist Level 1 showing advanced design tools and features",
      title: "Advanced Design Tools"
    }
  ];
  
  const openLightbox = (imageIndex: number) => {
    setCurrentImageIndex(imageIndex);
    setIsLightboxOpen(true);
  };

  const features = [
    {
      icon: <Zap className="h-6 w-6 text-yellow-500" />,
      title: "Basic Digitizing Tools",
      description: "Essential tools for creating your first embroidery designs with guided workflows."
    },
    {
      icon: <CheckCircle className="h-6 w-6 text-green-500" />,
      title: "Automated Shape Drawing",
      description: "Smart tools that help you create perfect shapes and outlines automatically."
    },
    {
      icon: <Star className="h-6 w-6 text-blue-500" />,
      title: "Simple Filled Shapes",
      description: "Create beautiful filled designs with customizable density and patterns."
    },
    {
      icon: <FileText className="h-6 w-6 text-purple-500" />,
      title: "Applique Design Creation",
      description: "Specialized tools for creating stunning applique designs with precise placement."
    },
    {
      icon: <Users className="h-6 w-6 text-pink-500" />,
      title: "Running Stitch Designs",
      description: "Perfect for outlining, details, and decorative elements in your embroidery."
    }
  ];

  const systemRequirements = {
    windows: {
      os: "Windows 10/11",
      processor: "Intel i3 or equivalent",
      memory: "4 GB RAM minimum",
      storage: "500 MB available space",
      display: "1024x768 minimum resolution"
    },
    mac: {
      os: "macOS 10.14 or later",
      processor: "Intel or Apple Silicon",
      memory: "4 GB RAM minimum", 
      storage: "500 MB available space",
      display: "1024x768 minimum resolution"
    }
  };

  const tutorials = [
    {
      title: "Getting Started with StitchArtist Level 1",
      duration: "15 min",
      difficulty: "Beginner"
    },
    {
      title: "Creating Your First Applique Design",
      duration: "22 min", 
      difficulty: "Beginner"
    },
    {
      title: "Using Automated Shape Tools",
      duration: "18 min",
      difficulty: "Beginner"
    },
    {
      title: "Working with Running Stitches",
      duration: "12 min",
      difficulty: "Beginner"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="py-8" style={{background: 'linear-gradient(to right, #fff9e6, #fefce8)'}}>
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
              <Badge className="mb-4" style={{backgroundColor: '#fff9e6', color: 'var(--brand-golden)'}}>StitchArtist</Badge>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                StitchArtist Level 1
              </h1>
              <p className="text-xl text-gray-600 mb-6 max-w-2xl">
                Perfect for hobby embroiderers who need simple digitizing software. 
                Create your own embroidery designs with our beginner-friendly digitizing tools.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="text-center sm:text-left">
                  <div className="text-3xl font-bold text-black">$149</div>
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
                <Button size="lg" style={{backgroundColor: 'var(--brand-yellow)', color: '#000'}} className="hover:opacity-90">
                  <Download className="mr-2 h-5 w-5" />
                  Buy Now - $149
                </Button>
                <Button variant="outline" size="lg">
                  Try Free Demo
                </Button>
              </div>

              {/* Screenshot Preview Images */}
              <div className="mt-6">
                <div className="grid grid-cols-3 gap-3">
                  <button 
                    onClick={() => openLightbox(0)}
                    className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow cursor-pointer group"
                  >
                    <ImageWithFallback 
                      src={screenshotImage1}
                      alt="StitchArtist Level 1 interface"
                      className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-200"
                    />
                  </button>
                  <button 
                    onClick={() => openLightbox(1)}
                    className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow cursor-pointer group"
                  >
                    <ImageWithFallback 
                      src={screenshotImage2}
                      alt="StitchArtist Level 1 applique features"
                      className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-200"
                    />
                  </button>
                  <button 
                    onClick={() => openLightbox(2)}
                    className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow cursor-pointer group"
                  >
                    <ImageWithFallback 
                      src={screenshotImage3}
                      alt="StitchArtist Level 1 design tools"
                      className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-200"
                    />
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:w-96">
              <div className="mb-6">
                <ImageWithFallback 
                  src={stitchArtistLevel1Image}
                  alt="StitchArtist Level 1 - Create Designs from scratch. You can digitize! Mac and Windows versions included. Perfect for hobby embroiderers."
                  className="w-full h-auto rounded-lg shadow-lg"
                />
              </div>
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="font-semibold mb-4">What's Included:</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Basic digitizing tools
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Automated shape drawing
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Simple filled shapes
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Applique design creation
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Running stitch designs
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
                        StitchArtist Level 1 is for hobby embroiderers to inexpensively "Draw with stitches" and not spend too much time at the computer.
                      </p>
                      <p className="text-gray-600 mb-4">
                        Level 1 offers a robust set of stitch types, and properties, but with some of the traditional "digitizing" complexity removed.
                      </p>
                      <p className="text-gray-600 mb-4">
                        StitchArtist Level 1 is a great starting point for design creators, or anyone wanting to add stitches to a project.
                      </p>
                      <p className="text-gray-600 mb-4">
                        <strong>Typical projects include:</strong> Redwork, quilting, stippling, applique, freestanding lace fills, basic cross-stitch, outlining, satin borders, filled shapes and adding stitches to designs.
                      </p>
                      <p className="text-purple-600 font-medium">
                        StitchArtist level 1 features amazing applique treatments at the touch of a button.
                      </p>
                    </div>
                    <div className="flex justify-center lg:justify-end">
                      <ImageWithFallback 
                        src={stitchArtistLevel1Image}
                        alt="StitchArtist Level 1 - Create Designs from scratch. You can digitize! Perfect for hobby embroiderers."
                        className="w-full max-w-sm h-auto rounded-lg shadow-md"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* How do I use it? */}
              <Card>
                <CardHeader>
                  <CardTitle>How do I use it?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600">
                    StitchArtist is a program to create machine embroidery designs from scratch.
                  </p>
                  <p className="text-gray-600">
                    Draw your own, use the built-in shapes, or bring in a picture (such as .jpg), then 'draw with stitches' over the artwork, using it as a guide.
                  </p>
                  <p className="text-gray-600">
                    You control the shapes, sizes, set the stitching properties, and StitchArtist generates the actual stitches.
                  </p>
                  <p className="text-gray-600">
                    Those familiar with any modern drawing tool will feel very comfortable with StitchArtist, but the easy 'draw with points' spline tool makes creating shapes easy to learn.
                  </p>
                  <p className="text-gray-600">
                    When assigning stitches to shapes, you have freedom to change your mind at any time. You can assign any shape a new stitch type easily.
                  </p>
                </CardContent>
              </Card>

              {/* Easier Editing and Creation */}
              <Card>
                <CardHeader>
                  <CardTitle>Easier Editing and Creation</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-6">
                    Creating designs often requires the ability to edit shapes. StitchArtist has features that make object creation and editing easy:
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-gray-700">Stitch generation is instant and automatic.</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-gray-700">No mode changes for selection, editing, coloring, moving, sizing, rotating or adjusting properties.</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-gray-700">You can work in any number of display modes such as 3D. You aren't locked to a specific mode during any process.</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-gray-700">Hundreds of editable vector shapes are included.</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-gray-700">Several geometric shapes are easily created and altered with the automated shape tool.</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-gray-700">Perfect curves are 3 clicks away with the 3 point arc tool.</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-gray-700">Users unfamiliar with Bezier curves can use a simulated spline (draw with points) system that's easier to learn and teach.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* You can do this! */}
              <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
                <CardHeader>
                  <CardTitle className="text-blue-800">You can do this!</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-blue-700">
                    All you need is a simple project to get started on, and a willingness to try. You would be amazed at how many embroiderers thought that creating a design or adding stitches would be too hard – and then discovered that they can do it!
                  </p>
                  <p className="text-blue-700">
                    It's one reason that StitchArtist has the largest online community of any design creation or digitizing tool. People love to share ideas, projects, designs, and simply delight in what each other have created!
                  </p>
                  <p className="text-blue-700">
                    Level 1 does not include tools that new embroiderers find overwhelming. One example is the alternating input (Level 2) that is used by all professional digitizers, but requires a bit experience to use.
                  </p>
                </CardContent>
              </Card>

              {/* Ready for more? */}
              <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
                <CardHeader>
                  <CardTitle className="text-green-800">Ready for more?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-green-700">
                    The other levels are available as upgrades, and it costs no more to take the upgrade route than to purchase a higher level as one item.
                  </p>
                  <p className="text-green-700">
                    The upgrade to Level 2 is one of our more popular products, because so many people discover that they can make designs and want to do more!
                  </p>
                  <div className="flex gap-4 mt-6">
                    <Button 
                      variant="outline" 
                      className="text-green-700 border-green-300 hover:bg-green-100"
                      onClick={() => navigate('stitchartist-level-2')}
                    >
                      Learn About Level 2
                    </Button>
                    <Button 
                      variant="outline" 
                      className="text-green-700 border-green-300 hover:bg-green-100"
                      onClick={() => navigate('products')}
                    >
                      View All Levels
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
                  StitchArtist is available in multiple levels to match your digitizing needs. Level 1 is the perfect starting point for beginners.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Card className="border-2 border-blue-500 bg-blue-50">
                    <CardContent className="p-6">
                      <div className="text-center">
                        <h4 className="font-semibold text-blue-700 mb-2">Level 1</h4>
                        <p className="text-sm text-gray-600 mb-4">Perfect for beginners</p>
                        <div className="text-2xl font-bold text-blue-600 mb-4">$149</div>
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
                        <p className="text-sm text-gray-600 mb-4">Intermediate features</p>
                        <div className="text-2xl font-bold text-gray-700 mb-4">$199</div>
                        <ul className="text-sm text-left space-y-1">
                          <li>• Everything in Level 1</li>
                          <li>• Advanced fill options</li>
                          <li>• Complex shapes</li>
                          <li>• Pattern fills</li>
                          <li>• More stitch types</li>
                        </ul>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="text-center">
                        <h4 className="font-semibold mb-2">Level 3</h4>
                        <p className="text-sm text-gray-600 mb-4">Professional tools</p>
                        <div className="text-2xl font-bold text-gray-700 mb-4">$299</div>
                        <ul className="text-sm text-left space-y-1">
                          <li>• Everything in Level 2</li>
                          <li>• Photo digitizing</li>
                          <li>• Cross stitch</li>
                          <li>• Advanced editing</li>
                          <li>• Professional output</li>
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Why Start with Level 1?</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <div>
                    <h4 className="font-semibold mb-3">Perfect Foundation</h4>
                    <p className="text-sm text-gray-600 mb-4">
                      Level 1 provides all the essential tools you need to start digitizing. Learn the fundamentals 
                      without being overwhelmed by advanced features.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3">Easy Upgrade Path</h4>
                    <p className="text-sm text-gray-600 mb-4">
                      When you're ready for more advanced features, you can upgrade to Level 2 or 3 and pay only 
                      the difference in price.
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
                              <TableHead className="text-center font-semibold bg-blue-100 text-blue-800">Level 1</TableHead>
                              <TableHead className="text-center font-semibold">Level 2</TableHead>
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
                              <TableHead className="text-center font-semibold bg-blue-100 text-blue-800">Level 1</TableHead>
                              <TableHead className="text-center font-semibold">Level 2</TableHead>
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
                    <Star className="h-5 w-5 text-purple-500" />
                    Freestanding Background
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="mb-4">
                    <ImageWithFallback 
                      src={freestandingBackgroundImage}
                      alt="Freestanding Background Examples"
                      className="w-full h-48 object-contain bg-gray-50 rounded-lg"
                    />
                  </div>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-start gap-2">
                      <span className="text-purple-500 mt-1">•</span>
                      Can be used to make lace designs
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-500 mt-1">•</span>
                      Can be used under other objects for freestanding support
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-500 mt-1">•</span>
                      Single-run style for creating even grids for a quilted look on fringes, etc.
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    Cross Stitch
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="mb-4">
                    <ImageWithFallback 
                      src={crossStitchImage}
                      alt="Cross stitch interface with properties panel"
                      className="w-full h-32 object-contain bg-gray-50 rounded-lg"
                    />
                  </div>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-start gap-2">
                      <span className="text-green-500 mt-1">•</span>
                      Open and closed paths supported
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-500 mt-1">•</span>
                      Fixed grid to adjacent objects can align
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Tools and Properties */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>StitchArtist 1 Tools and Stitch Properties</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-6">
                  <ImageWithFallback 
                    src={toolsPropertiesImage}
                    alt="StitchArtist Tools and Properties Interface"
                    className="w-full max-h-96 object-contain bg-gray-50 rounded-lg"
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3">Key Stitch Properties:</h4>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li>• Density controls for all stitch types</li>
                      <li>• Angle adjustments</li>
                      <li>• Stitch length customization</li>
                      <li>• Pull compensation settings</li>
                      <li>• Underlay options</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3">Auto-Stitch Properties:</h4>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li>• Automatic stitch type selection</li>
                      <li>• Smart density calculations</li>
                      <li>• Optimized stitch angles</li>
                      <li>• Built-in compensation</li>
                      <li>• Quality control settings</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Advanced Text Tools */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Advanced Text Tools</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-3">Custom Text Features:</h4>
                  <div className="grid md:grid-cols-2 gap-6">
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="flex items-start gap-2">
                        <span className="text-blue-500 mt-1">•</span>
                        Custom envelope creation and editing for shaped text
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-blue-500 mt-1">•</span>
                        Custom text baselines for text that follows any shape
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-blue-500 mt-1">•</span>
                        Name drops at any angle and alignment for custom rotation
                      </li>
                    </ul>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="flex items-start gap-2">
                        <span className="text-blue-500 mt-1">•</span>
                        Vertical text orientation options
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-blue-500 mt-1">•</span>
                        Curved and wavy text effects
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-blue-500 mt-1">•</span>
                        Professional typography controls
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* StitchArtist Level 1 Logo */}
            <div className="flex justify-center mb-8">
              <ImageWithFallback 
                src="figma:asset/8dfa325adfc512fbf9acd7de9c42423ebeec3977.png"
                alt="Embrilliance StitchArtist Level 1 - Create Designs from scratch. You can digitize! Mac and Windows versions included!"
                className="w-full max-w-md h-auto"
              />
            </div>

            {/* Freestanding Background Tool */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-purple-500" />
                  Freestanding Background
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid lg:grid-cols-2 gap-8 items-center">
                  <div className="space-y-4">
                    <div className="mb-4">
                      <ImageWithFallback 
                        src={freestandingBackgroundImage}
                        alt="Freestanding Background tool interface showing design options and patterns"
                        className="w-full h-auto rounded-lg shadow-md bg-gray-50"
                      />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <ul className="space-y-3 text-gray-700">
                      <li className="flex items-start gap-3">
                        <span className="text-purple-500 mt-1 text-lg">•</span>
                        <span>Can be used to make lace designs</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-purple-500 mt-1 text-lg">•</span>
                        <span>Can be used under other objects for freestanding support</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-purple-500 mt-1 text-lg">•</span>
                        <span>Single-run style for creating even grids for a quilted look on fringes, etc.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Also Included Section */}
            <Card>
              <CardHeader>
                <CardTitle>Also Included</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <FileText className="h-6 w-6 text-orange-600" />
                    </div>
                    <h4 className="font-semibold mb-2">100+ Outlines</h4>
                    <p className="text-sm text-gray-600">
                      Ready-to-use outline designs for any stitch type including applique
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Star className="h-6 w-6 text-green-600" />
                    </div>
                    <h4 className="font-semibold mb-2">150+ Motifs</h4>
                    <p className="text-sm text-gray-600">
                      Decorative elements for run and fill stitching
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Users className="h-6 w-6 text-purple-600" />
                    </div>
                    <h4 className="font-semibold mb-2">50+ Emboss Patterns</h4>
                    <p className="text-sm text-gray-600">
                      Three-dimensional embossed effects for your designs
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Zap className="h-6 w-6 text-pink-600" />
                    </div>
                    <h4 className="font-semibold mb-2">15+ Fill Patterns</h4>
                    <p className="text-sm text-gray-600">
                      Decorative fill patterns to enhance your embroidery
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

      {/* Bottom CTA */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to Start Digitizing?
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of embroiderers who have started their digitizing journey with StitchArtist Level 1. 
            Get both Windows and Mac versions with our 90-day money back guarantee.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
              <Download className="mr-2 h-5 w-5" />
              Buy Now - $149
            </Button>
            <Button variant="outline" size="lg">
              Try Free Demo
            </Button>
            <Button variant="ghost" size="lg" onClick={() => navigate('contact')}>
              Have Questions? Contact Us
            </Button>
          </div>
        </div>
      </div>

      {/* Image Gallery Lightbox */}
      <ImageGalleryLightbox
        images={screenshotImages}
        isOpen={isLightboxOpen}
        currentImageIndex={currentImageIndex}
        onClose={() => setIsLightboxOpen(false)}
        onImageChange={setCurrentImageIndex}
      />
    </div>
  );
}