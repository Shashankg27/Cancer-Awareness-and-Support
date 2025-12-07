import { useState, useEffect } from 'react'

// Curated cancer awareness quotes
const cancerAwarenessQuotes = [
    {
      content: "Early detection saves lives. Get screened regularly and know your body.",
      author: "Cancer Awareness Foundation"
    },
    {
      content: "You are stronger than you think, braver than you believe, and more loved than you know.",
      author: "Cancer Survivor Community"
    },
    {
      content: "Hope is being able to see that there is light despite all of the darkness.",
      author: "Desmond Tutu"
    },
    {
      content: "Cancer is a word, not a sentence. You are not alone in this fight.",
      author: "Support Network"
    },
    {
      content: "The greatest healing therapy is friendship and love. Together we are stronger.",
      author: "Cancer Support Community"
    },
    {
      content: "Early detection is the best protection. Know the signs, save a life.",
      author: "Medical Professionals"
    },
    {
      content: "You never know how strong you are until being strong is the only choice you have.",
      author: "Cancer Warriors"
    },
    {
      content: "Every step forward, no matter how small, is a victory in the fight against cancer.",
      author: "Hope Foundation"
    },
    {
      content: "Awareness is the first step towards prevention. Knowledge empowers us all.",
      author: "Cancer Research Institute"
    },
    {
      content: "In the face of adversity, we find our greatest strength. You are not alone.",
      author: "Support Circle"
    },
    {
      content: "Regular screenings can catch cancer early when it's most treatable.",
      author: "Health Advocates"
    },
    {
      content: "Together, we can turn fear into hope, and hope into healing.",
      author: "Cancer Awareness Movement"
    },
    {
      content: "Your story is not over. Every day is a new chapter in your journey.",
      author: "Survivor Network"
    },
    {
      content: "Prevention is better than cure. Take care of your health today.",
      author: "Wellness Community"
    },
    {
      content: "The human spirit is stronger than anything that can happen to it.",
      author: "C.C. Scott"
    }
  ]

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [quote, setQuote] = useState(null)
  const [loading, setLoading] = useState(true)
  const [formSubmitted, setFormSubmitted] = useState(false)

  // Get random cancer awareness quote
  useEffect(() => {
    const getRandomQuote = () => {
      setLoading(true)
      // Simulate a small delay for better UX
      setTimeout(() => {
        const randomIndex = Math.floor(Math.random() * cancerAwarenessQuotes.length)
        setQuote(cancerAwarenessQuotes[randomIndex])
        setLoading(false)
      }, 300)
    }

    getRandomQuote()
    // Refresh quote every 30 seconds
    const interval = setInterval(getRandomQuote, 30000)
    return () => clearInterval(interval)
  }, [])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // In a real application, this would send data to a backend
    console.log('Form submitted:', formData)
    setFormSubmitted(true)
    setFormData({ name: '', email: '', message: '' })
    
    // Reset success message after 5 seconds
    setTimeout(() => {
      setFormSubmitted(false)
    }, 5000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-blue-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-pink-600">💗 Cancer Awareness & Support</h1>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-700 hover:text-pink-600 transition">Home</a>
              <a href="#contact" className="text-gray-700 hover:text-pink-600 transition">Contact</a>
              <a href="#quotes" className="text-gray-700 hover:text-pink-600 transition">Inspiration</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Landing Section with Banner */}
      <section id="home" className="bg-gradient-to-br from-pink-200 via-rose-100 to-purple-200 py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            {/* Banner Image - Left */}
            <div className="w-full md:w-1/2 flex justify-center">
              <img 
                src="/banner.jpg" 
                alt="Cancer Awareness Banner - Support and Hope"
                className="w-full max-w-md h-auto object-contain rounded-lg shadow-lg"
              />
            </div>
            
            {/* Welcome Message - Right */}
            <div className="w-full md:w-1/2">
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4 md:mb-6">
                Together We Are Stronger
              </h2>
              <p className="text-lg md:text-xl text-pink-600 mb-4 md:mb-6 font-semibold">
                Supporting those affected by cancer with hope, care, and community
              </p>
              <p className="text-base md:text-lg text-gray-700 leading-relaxed">
                You are not alone in this journey. Our mission is to provide awareness, 
                support, and resources to help navigate the challenges of cancer with 
                strength and dignity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Message Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Mission
            </h3>
            <div className="w-24 h-1 bg-pink-500 mx-auto mb-8"></div>
          </div>
          <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
            <p className="text-lg leading-relaxed">
              Cancer affects millions of lives each year, but together we can make a difference. 
              Our platform is dedicated to raising awareness about cancer prevention, early detection, 
              and providing emotional support to those who need it most.
            </p>
            <p className="text-lg leading-relaxed">
              Whether you're a patient, survivor, caregiver, or someone looking to help, 
              we're here to provide information, resources, and a supportive community. 
              Every story matters, every voice counts, and every step forward is a victory.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <div className="bg-pink-50 p-6 rounded-lg text-center">
                <div className="text-4xl mb-4">💪</div>
                <h4 className="font-semibold text-gray-900 mb-2">Strength</h4>
                <p className="text-gray-600">Find your inner strength</p>
              </div>
              <div className="bg-blue-50 p-6 rounded-lg text-center">
                <div className="text-4xl mb-4">🤝</div>
                <h4 className="font-semibold text-gray-900 mb-2">Support</h4>
                <p className="text-gray-600">A community that cares</p>
              </div>
              <div className="bg-purple-50 p-6 rounded-lg text-center">
                <div className="text-4xl mb-4">💡</div>
                <h4 className="font-semibold text-gray-900 mb-2">Awareness</h4>
                <p className="text-gray-600">Knowledge is power</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quotes Section */}
      <section id="quotes" className="py-16 md:py-24 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Daily Inspiration
            </h3>
            <div className="w-24 h-1 bg-purple-500 mx-auto mb-8"></div>
            <p className="text-gray-600">A new quote every 30 seconds to keep you motivated</p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border-l-4 border-purple-500">
            {loading ? (
              <div className="text-center py-8">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500"></div>
                <p className="mt-4 text-gray-600">Loading inspiration...</p>
              </div>
            ) : quote ? (
              <div className="text-center">
                <blockquote className="text-2xl md:text-3xl font-medium text-gray-800 mb-6 italic">
                  "{quote.content}"
                </blockquote>
                <p className="text-lg text-gray-600 font-semibold">
                  — {quote.author}
                </p>
              </div>
            ) : (
              <p className="text-center text-gray-600">Unable to load quote at this time.</p>
            )}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact" className="py-16 md:py-24 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Get In Touch
            </h3>
            <div className="w-24 h-1 bg-pink-500 mx-auto mb-8"></div>
            <p className="text-gray-600">
              Have questions or need support? We're here to help.
            </p>
          </div>

          <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl shadow-xl p-8 md:p-10">
            {formSubmitted && (
              <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
                <p className="font-semibold">✓ Thank you! Your message has been received.</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent transition outline-none"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent transition outline-none"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows="6"
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent transition outline-none resize-none"
                  placeholder="Your message here..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-pink-600 hover:to-purple-700 transform hover:scale-105 transition duration-200 shadow-lg"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h4 className="text-2xl font-bold mb-4">💗 Cancer Awareness & Support</h4>
            <p className="text-gray-400 mb-6">
              Together, we can make a difference. Every step forward counts.
            </p>
            <div className="flex justify-center space-x-6 text-sm text-gray-400">
              <a href="#home" className="hover:text-white transition">Home</a>
              <a href="#contact" className="hover:text-white transition">Contact</a>
              <a href="#quotes" className="hover:text-white transition">Inspiration</a>
            </div>
            <p className="mt-8 text-gray-500 text-sm">
              © {new Date().getFullYear()} Cancer Awareness & Support. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
