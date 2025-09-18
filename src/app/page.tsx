import Head from 'next/head';

interface Post {
  id: number;
  title: string;
  body: string;
}

// Data fetching is done on the server, directly within the component
async function getPosts(): Promise<Post[]> {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts');
  const posts: Post[] = await res.json();
  return posts.slice(0, 10);
}

export const metadata = {
  title: 'Blog Listing - Next.js SSR',
  description: 'A list of blog posts fetched using Server-Side Rendering (SSR) with Next.js for better SEO.',
};

export default async function HomePage() {
  const posts = await getPosts();

  return (
    <main className="min-h-screen bg-gray-100 py-10">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-8">Latest Blog Posts</h1>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <div key={post.id} className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
              <h2 className="text-xl font-semibold text-blue-600 mb-2">{post.title}</h2>
              <p className="text-gray-700">{post.body}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}