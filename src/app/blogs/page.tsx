import Image from 'next/image'
import Link from 'next/link'

const blogPosts = [
  {
    id: 1,
    title: 'The Ultimate Guide to E-commerce Email Marketing in 2024',
    excerpt: 'Learn the strategies and tactics that top e-commerce brands use to drive revenue through email marketing.',
    category: 'Email Marketing',
    date: 'Dec 1, 2024',
    readTime: '8 min read',
    image: '/blog_banner.png',
    featured: true,
  },
  {
    id: 2,
    title: 'How to Build High-Converting Email Flows',
    excerpt: 'A step-by-step guide to creating automated email sequences that convert subscribers into customers.',
    category: 'Automation',
    date: 'Nov 28, 2024',
    readTime: '6 min read',
    image: '/emails/email_1.png',
  },
  {
    id: 3,
    title: 'SEO Strategies That Actually Work in 2024',
    excerpt: 'Discover the SEO techniques that are driving real results for e-commerce brands this year.',
    category: 'SEO',
    date: 'Nov 25, 2024',
    readTime: '10 min read',
    image: '/emails/email_2.png',
  },
  {
    id: 4,
    title: 'The Power of Segmentation in Email Marketing',
    excerpt: 'How to segment your email list for maximum engagement and conversion rates.',
    category: 'Email Marketing',
    date: 'Nov 22, 2024',
    readTime: '5 min read',
    image: '/emails/email_3.png',
  },
  {
    id: 5,
    title: 'Measuring Email Marketing ROI: A Complete Guide',
    excerpt: 'Learn how to track, measure, and optimize your email marketing return on investment.',
    category: 'Analytics',
    date: 'Nov 18, 2024',
    readTime: '7 min read',
    image: '/emails/email_4.png',
  },
  {
    id: 6,
    title: 'Building Customer Loyalty Through Email',
    excerpt: 'Strategies for using email to build lasting relationships with your customers.',
    category: 'Retention',
    date: 'Nov 15, 2024',
    readTime: '6 min read',
    image: '/emails/email_5.png',
  },
]

const categories = ['All', 'Email Marketing', 'Automation', 'SEO', 'Analytics', 'Retention']

export default function BlogsPage() {
  const featuredPost = blogPosts.find(post => post.featured)
  const regularPosts = blogPosts.filter(post => !post.featured)

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-20"
            style={{
              background: 'radial-gradient(50% 50% at 50% 50%, rgba(174, 42, 201, 0.4) 0%, rgba(174, 42, 201, 0) 100%)',
            }}
          />
        </div>

        <div className="container relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-responsive-hero font-sharp-grotesk font-medium mb-6">
              <span className="text-white">Our </span>
              <span className="gradient-text">Blog</span>
            </h1>
            <p className="text-radicalz-text-muted font-glacial text-lg md:text-xl">
              Insights, strategies, and tips to help you achieve radical results
              in your marketing efforts.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8">
        <div className="container">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                className={`
                  px-4 py-2 rounded-full font-glacial text-sm transition-all duration-300
                  ${category === 'All'
                    ? 'bg-gradient-primary text-white'
                    : 'bg-white/5 text-radicalz-text-muted hover:bg-white/10 hover:text-white'
                  }
                `}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Post */}
      {featuredPost && (
        <section className="py-8 md:py-12">
          <div className="container">
            <Link href={`/blogs/${featuredPost.id}`} className="group block">
              <div className="grid md:grid-cols-2 gap-8 items-center rounded-2xl overflow-hidden bg-white/5 gradient-border p-6 md:p-8 hover:bg-white/10 transition-all duration-500">
                {/* Image */}
                <div className="aspect-video relative rounded-xl overflow-hidden">
                  <Image
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>

                {/* Content */}
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <span className="px-3 py-1 rounded-full bg-radicalz-purple/30 text-radicalz-pink font-glacial text-xs uppercase tracking-wider">
                      {featuredPost.category}
                    </span>
                    <span className="font-glacial text-sm text-radicalz-text-muted">
                      {featuredPost.date}
                    </span>
                    <span className="font-glacial text-sm text-radicalz-text-muted">
                      {featuredPost.readTime}
                    </span>
                  </div>
                  <h2 className="font-sharp-grotesk text-2xl md:text-3xl text-white mb-4 group-hover:text-radicalz-pink transition-colors">
                    {featuredPost.title}
                  </h2>
                  <p className="font-glacial text-radicalz-text-muted mb-6">
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex items-center gap-2 text-radicalz-pink">
                    <span className="font-glacial text-sm">Read Article</span>
                    <Image
                      src="/arrow_right_purple.svg"
                      alt=""
                      width={16}
                      height={16}
                    />
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* Blog Grid */}
      <section className="py-12 md:py-16">
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularPosts.map((post) => (
              <Link
                key={post.id}
                href={`/blogs/${post.id}`}
                className="group block"
              >
                <article className="h-full rounded-2xl overflow-hidden bg-white/5 gradient-border hover:bg-white/10 transition-all duration-500">
                  {/* Image */}
                  <div className="aspect-video relative overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="px-2 py-0.5 rounded-full bg-radicalz-purple/20 text-radicalz-pink font-glacial text-xs uppercase tracking-wider">
                        {post.category}
                      </span>
                      <span className="font-glacial text-xs text-radicalz-text-muted">
                        {post.readTime}
                      </span>
                    </div>
                    <h3 className="font-sharp-grotesk text-lg text-white mb-2 group-hover:text-radicalz-pink transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="font-glacial text-sm text-radicalz-text-muted line-clamp-2">
                      {post.excerpt}
                    </p>
                    <p className="font-glacial text-xs text-radicalz-text-muted mt-4">
                      {post.date}
                    </p>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center p-8 md:p-12 rounded-2xl bg-gradient-to-r from-radicalz-purple/20 to-radicalz-purple-bright/20 gradient-border">
            <Image
              src="/newsletter.svg"
              alt=""
              width={48}
              height={48}
              className="mx-auto mb-6"
            />
            <h2 className="font-sharp-grotesk text-2xl md:text-3xl text-white mb-4">
              Subscribe to Our Newsletter
            </h2>
            <p className="font-glacial text-radicalz-text-muted mb-8">
              Get the latest insights and strategies delivered straight to your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-glacial placeholder:text-radicalz-text-muted focus:outline-none focus:border-radicalz-purple transition-colors"
              />
              <button type="submit" className="cta-button px-6 py-3">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
