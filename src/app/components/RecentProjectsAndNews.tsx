import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import image1 from "figma:asset/8e4ab1a674c2247588d9616925bf70e36e30008a.png";
import image2 from "figma:asset/f665a36bb0c1d4c6af2dddeac4838279ed180054.png";
import image3 from "figma:asset/96f9fcf71207e5186f38312430b4968d7f3475a2.png";

export function RecentProjectsAndNews() {
  const articles = [
    {
      id: 1,
      title: "Trending Patches – made easily!",
      description: "A free 9 patch pack for customization from Lisa Shaw along with education on how to customize lettering, all from Embrilliance.",
      image: image1,
      buttonText: "Read More »"
    },
    {
      id: 2,
      title: "Start your Christmas Decorating Early with our Free \"12 Swirly Days of Christmas\" Design Library",
      description: "You know that November always comes with crazy schedules and last-minute decorating debacles! If you've",
      image: image2,
      buttonText: "Read More »"
    },
    {
      id: 3,
      title: "Chillaxing Can Coolers for a Special Summer Birthday with a Free Kayak Embroidery Design",
      description: "Get a free Kayak Icon Embroidery design and tips on how to stitch successfully on neoprene can cozies with this post from our Lisa Shaw",
      image: image3,
      buttonText: "Read More »"
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">
            Recent Projects and News
          </h3>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Stay updated with the latest embroidery projects, tutorials, and free designs from the Embrilliance community.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <Card key={article.id} className="group hover:shadow-lg transition-all duration-300">
              <div className="relative overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <CardContent className="p-6">
                <h4 className="font-semibold text-gray-900 mb-3 line-clamp-3">
                  {article.title}
                </h4>

                <p className="text-gray-600 mb-4 line-clamp-3">
                  {article.description}
                </p>

                <Button 
                  variant="outline"
                  className="border-2 transition-colors hover:text-white"
                  style={{
                    borderColor: 'var(--brand-purple)',
                    color: 'var(--brand-purple)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'var(--brand-purple)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }}
                >
                  {article.buttonText}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to action */}
        <div className="text-center mt-12">
          <Button 
            variant="outline" 
            size="lg" 
            className="border-2 hover:text-white transition-colors"
            style={{
              borderColor: 'var(--brand-orange)',
              color: 'var(--brand-orange)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--brand-orange)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
            }}
          >
            View All Articles & Tutorials
          </Button>
        </div>
      </div>
    </section>
  );
}