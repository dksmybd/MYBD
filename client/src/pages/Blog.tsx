import { ArrowRight, Calendar, User } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { SeoHead } from "@/components/SeoHead";

export default function Blog() {
  const { data: posts = [] } = useQuery({ queryKey: ["/api/blog-posts"], queryFn: () => fetch("/api/blog-posts").then(r => r.json()) });

  const featured = posts.length > 0 ? posts[0] : null;
  const recent = posts.slice(1);

  return (
    <div className="font-sans text-foreground bg-gray-50 min-h-screen">
      <SeoHead page="blog" />
      <section className="bg-[#1f1e1c] py-20 text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold font-poppins mb-6">Our Blog</h1>
          <p className="text-lg text-gray-300">
            Insights, trends, and expert advice on commercial printing, graphic design, and corporate gifting strategies.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {featured && (
            <div className="mb-16">
              <h2 className="text-2xl font-bold font-poppins mb-8">Featured Article</h2>
              <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 flex flex-col lg:flex-row group hover:shadow-xl transition-all duration-300 cursor-pointer">
                {featured.imageUrl && (
                  <div className="lg:w-1/2 overflow-hidden">
                    <img src={featured.imageUrl} alt={featured.title} className="w-full h-full object-cover min-h-[300px] group-hover:scale-105 transition-transform duration-700" />
                  </div>
                )}
                <div className={`${featured.imageUrl ? "lg:w-1/2" : "w-full"} p-8 md:p-12 flex flex-col justify-center`}>
                  <div className="flex items-center gap-4 mb-6 text-sm text-gray-500">
                    <span className="bg-primary/10 text-primary font-medium px-3 py-1 rounded-full">{featured.category}</span>
                    {featured.publishedAt && (
                      <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {new Date(featured.publishedAt).toLocaleDateString()}</span>
                    )}
                  </div>
                  <h3 className="text-3xl font-bold font-poppins mb-4 group-hover:text-primary transition-colors">{featured.title}</h3>
                  <p className="text-gray-600 text-lg mb-8 leading-relaxed">{featured.excerpt}</p>
                  <div className="flex items-center justify-between mt-auto">
                    <div className="flex items-center gap-2 text-sm text-gray-600 font-medium">
                      <User className="w-4 h-4" /> {featured.author}
                    </div>
                    <span className="inline-flex items-center text-primary font-medium">
                      Read Article <ArrowRight className="w-4 h-4 ml-2" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {recent.length > 0 && (
            <>
              <h2 className="text-2xl font-bold font-poppins mb-8">Recent Articles</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {recent.map((post: any) => (
                  <div key={post.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 group hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col">
                    {post.imageUrl && (
                      <div className="aspect-[16/9] overflow-hidden">
                        <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      </div>
                    )}
                    <div className="p-8 flex flex-col flex-1">
                      <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
                        <span className="bg-secondary/10 text-secondary font-medium px-3 py-1 rounded-full">{post.category}</span>
                        {post.publishedAt && (
                          <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {new Date(post.publishedAt).toLocaleDateString()}</span>
                        )}
                      </div>
                      <h3 className="text-2xl font-bold font-poppins mb-3 group-hover:text-secondary transition-colors">{post.title}</h3>
                      <p className="text-gray-600 mb-6 leading-relaxed flex-1">{post.excerpt}</p>
                      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <div className="flex items-center gap-2 text-sm text-gray-600 font-medium">
                          <User className="w-4 h-4" /> {post.author}
                        </div>
                        <span className="inline-flex items-center text-secondary font-medium group-hover:translate-x-1 transition-transform">
                          <ArrowRight className="w-5 h-5" />
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}