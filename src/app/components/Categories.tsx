import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useNavigation } from "./AppRouter";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Check, X } from "lucide-react";
import level1Image from 'figma:asset/8dfa325adfc512fbf9acd7de9c42423ebeec3977.png';
import level2Image from 'figma:asset/d04c45109caff356996e1e60c1f5807b8f03ff5c.png';
import level3Image from 'figma:asset/f19f2c99ef4a991dc172b7ea93d5302026839be5.png';

export function Categories() {
  const { navigate } = useNavigation();
  const categories = [
    {
      id: 1,
      name: "StitchArtist Level 1",
      description: "Perfect for hobby embroiderers who need simple digitizing software to create stitches without going into debt or spending too much computer time.",
      fullDescription: "Level 1 offers a limited set of stitch types and, more importantly, properties for those stitches, so that the user can simply 'create' without needing to learn many steps. Level 1 includes an automated shape drawing tool to help users create simple shapes easily, from squares and rounded rectangles, circles and ovals, polygons, stars, and spirals, all which can be converted to multiple stitch types. Typical projects for Level 1 are applique designs, running stitch designs and simple filled shapes, backgrounds or unifying elements for design compositions etc.",
      image: level1Image,
      badge: "Beginner",
      color: "bg-blue-100 text-blue-700",
      page: "products",
      price: "$149"
    },
    {
      id: 2,
      name: "StitchArtist Level 2",
      description: "Includes all Level 1 tools and is designed for production and skills training for those who would like to create more sophisticated embroidery designs.",
      fullDescription: "Level 2 includes all Level 1 tools and is designed for production and skills training for those who would like to create more sophisticated embroidery designs (logos), as well as a more complete set of digitizing tools. It will allow the user to learn a wide cross-section of embroidery stitch types and properties, and have enough freedom to create virtually any design. If you are looking to use satin stitches to their fullest extent, you'll want Level 2. This level allows you to import .SVG vector art and some cutting file formats (.FCM and .studio) for use as objects. Included is our World's-First automatic 3D Foam column underlay; this automates the process of converting any suitable satin-stitch elements into 3D Foam embroidery with a single, simple setting.",
      image: level2Image,
      badge: "Intermediate",
      color: "bg-green-100 text-green-700",
      page: "products",
      price: "$399"
    },
    {
      id: 3,
      name: "StitchArtist Level 3",
      description: "Includes Level 1 and Level 2 tools. Crafted for those who either love to create designs or are digitizers working commercially in the machine embroidery field.",
      fullDescription: "Level 3 includes Level 1 and Level 2 tools. We crafted it for those who either love to create designs or are digitizers working commercially in the machine embroidery field. This level includes advanced items such as Styles, QuickStyles, an Eyelet tool, Carving lines, graphical operators such as Cut, AND, Union, Flatten, Inflate/Deflate, Re-construct and Break. Along with exciting additional stitch types such as our faux-overlock patch-making Edge tool, StitchArtist 3 also allows for the content within the product to be expanded by publishing Motifs and Embossed effects. Additional controls are available to work in your preferred method. The properties for each stitch type are fully revealed and operations for vector support, including export, are added. With level 3, you can draw .svg and cutting machine designs directly. It offers branching of all object types including sub-branches that don't need to touch. There's even a tool to automatically outline existing design stitches, making for easy borders on existing stitch-file elements. The inclusion of advanced lettering tools makes it easy to create custom enveloping, baselines of any shape, and templates to automate name-drops. For digitizers who need to create custom fonts for their embroidery clients or those that want to publish fonts for their fellow StitchArtist users, level 3 includes object-based, scalable font publishing using our world-renowned BX installer format, complete with rights management built in, all at no additional cost.",
      image: level3Image,
      badge: "Professional",
      color: "bg-purple-100 text-purple-700",
      page: "products",
      price: "$599"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">
            StitchArtist Software Levels
          </h3>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Choose the perfect level of embroidery digitizing software for your needs, 
            from beginner-friendly tools to professional-grade features.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {categories.map((category) => (
            <Card 
              key={category.id}
              className="group hover:shadow-lg transition-all duration-300 cursor-pointer overflow-hidden h-full flex flex-col"
              onClick={() => navigate(category.page as any)}
            >
              <div className="relative bg-white p-4">
                <ImageWithFallback
                  src={category.image}
                  alt={`${category.name}`}
                  className="w-full h-40 object-contain group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 right-3">
                  <Badge className={category.color}>
                    {category.badge}
                  </Badge>
                </div>
                <div className="absolute top-3 left-3">
                  <Badge className="bg-pink-500 text-white">
                    {category.price}
                  </Badge>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              <CardContent className="p-6 flex-1 flex flex-col">
                <h4 className="font-semibold text-gray-900 mb-3">
                  {category.name}
                </h4>
                <p className="text-sm text-gray-600 mb-4 flex-1">
                  {category.description}
                </p>
                <div className="mt-auto">
                  <button 
                    className="w-full bg-pink-500 hover:bg-pink-600 text-white py-2 px-4 rounded transition-colors duration-200"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(category.page as any);
                    }}
                  >
                    Learn More & Buy
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Software Benefits */}
        <div className="mt-12 bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl p-8">
          <div className="text-center mb-8">
            <h4 className="text-xl font-semibold text-gray-900 mb-3">
              ✨ Why Choose Embrilliance StitchArtist?
            </h4>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Create designs from scratch with our intuitive digitizing software. 
              Mac & Windows versions included, no dongles required, commercial license included, 
              and backed by our 90-day money-back guarantee.
            </p>
          </div>

          {/* Feature Comparison Chart */}
          <div className="mt-8">
            <h5 className="text-lg font-semibold text-gray-900 mb-4 text-center">
              Complete Feature Comparison
            </h5>
            
            <Tabs defaultValue="stitches" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="stitches">Stitch Types</TabsTrigger>
                <TabsTrigger value="tools">Tools & Methods</TabsTrigger>
              </TabsList>
              
              <TabsContent value="stitches">
                <div className="bg-white rounded-lg p-4 overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="font-semibold">Stitch Type</TableHead>
                        <TableHead className="text-center font-semibold">Level 1</TableHead>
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
                <div className="bg-white rounded-lg p-4 overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="font-semibold">Tool/Method</TableHead>
                        <TableHead className="text-center font-semibold">Level 1</TableHead>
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
        </div>
      </div>
    </section>
  );
}