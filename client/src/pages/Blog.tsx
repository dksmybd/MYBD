import { ArrowRight, Calendar, User } from "lucide-react";
import { Link } from "wouter";
import blogHeroImg from "@/assets/images/blog-hero.png";
import blogGiftsImg from "@/assets/images/blog-gifts.png";
import printingImg from "@/assets/images/printing.png";

export default function Blog() {
  const posts = [
    {
      title: "The Impact of Print Marketing in a Digital World",
      excerpt: "Why tangible marketing materials still hold massive value for your brand identity and how to leverage them effectively alongside digital campaigns.",
      category: "Printing",
      date: "Oct 24, 2024",
      author: "Sarah Jenkins",
      image: blogHeroImg,
      featured: true
    },
    {
      title: "Choosing the Right Paper Stock for Business Cards",
      excerpt: "A comprehensive guide to understanding paper weights, finishes, and textures to make the best first impression.",
      category: "Design",
      date: "Oct 18, 2024",
      author: "Mike Torres",
      image: printingImg,
      featured: false
    },
    {
      title: "Top 5 Corporate Gifting Trends for the Holidays",
      excerpt: "Discover what companies are gifting this year to stand out, show appreciation, and boost employee morale.",
      category: "Corporate Gifts",
      date: "Oct 12, 2024",
      author: "Emily Chen",
      image: blogGiftsImg,
      featured: false
    }
  ];

  return (
    <div className="font-sans text-foreground bg-gray-50 min-h-screen">
      {/* Page Header */}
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
          
          {/* Featured Post */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold font-poppins mb-8">Featured Article</h2>
            {posts.filter(p => p.featured).map((post, idx) => (
              <div key={idx} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 flex flex-col lg:flex-row group hover:shadow-xl transition-all duration-300 cursor-pointer">
                <div className="lg:w-1/2 overflow-hidden">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover min-h-[300px] group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="lg:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-4 mb-6 text-sm text-gray-500">
                    <span className="bg-primary/10 text-primary font-medium px-3 py-1 rounded-full">{post.category}</span>
                    <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {post.date}</span>
                  </div>
                  <h3 className="text-3xl font-bold font-poppins mb-4 group-hover:text-primary transition-colors">{post.title}</h3>
                  <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between mt-auto">
                    <div className="flex items-center gap-2 text-sm text-gray-600 font-medium">
                      <User className="w-4 h-4" /> {post.author}
                    </div>
                    <span className="inline-flex items-center text-primary font-medium">
                      Read Article <ArrowRight className="w-4 h-4 ml-2" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Recent Posts Grid */}
          <h2 className="text-2xl font-bold font-poppins mb-8">Recent Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {posts.filter(p => !p.featured).map((post, idx) => (
              <div key={idx} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 group hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col">
                <div className="aspect-[16/9] overflow-hidden">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="p-8 flex flex-col flex-1">
                  <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
                    <span className="bg-secondary/10 text-secondary font-medium px-3 py-1 rounded-full">{post.category}</span>
                    <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {post.date}</span>
                  </div>
                  <h3 className="text-2xl font-bold font-poppins mb-3 group-hover:text-secondary transition-colors">{post.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed flex-1">
                    {post.excerpt}
                  </p>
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
          
        </div>
      </section>
    </div>
  );
}