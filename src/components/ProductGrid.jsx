function ProductGrid() {
  const products = [
    {
      name: 'Fancy Outfit',
      brand: 'Fancy Brand',
      image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&q=75&fit=crop&crop=top&w=600&h=700',
      price: '$19.99',
      originalPrice: '$39.99',
      discount: '-50%',
      isNew: true,
    },
    {
      name: 'Cool Outfit',
      brand: 'Cool Brand',
      image: 'https://images.unsplash.com/photo-1523359346063-d879354c0ea5?auto=format&q=75&fit=crop&crop=top&w=600&h=700',
      price: '$29.99',
    },
    {
      name: 'Nice Outfit',
      brand: 'Nice Brand',
      image: 'https://images.unsplash.com/photo-1548286978-f218023f8d18?auto=format&q=75&fit=crop&crop=top&w=600&h=700',
      price: '$35.00',
    },
    {
      name: 'Lavish Outfit',
      brand: 'Lavish Brand',
      image: 'https://images.unsplash.com/photo-1566207274740-0f8cf6b7d5a5?auto=format&q=75&fit=crop&crop=top&w=600&h=700',
      price: '$49.99',
    },
  ];

  return (
    <div className="bg-white py-6 sm:py-8 lg:py-12">
      <div className="mx-auto max-w-screen-2xl px-4 md:px-8">
        <div className="mb-10 md:mb-16">
          <h2 className="mb-4 text-center text-2xl font-bold text-gray-800 md:mb-6 lg:text-3xl">Selected</h2>
          <p className="mx-auto max-w-screen-md text-center text-gray-500 md:text-lg">This is a section of some simple filler text, also known as placeholder text. It shares some characteristics of a real written text but is random or otherwise generated.</p>
        </div>
        <div className="grid gap-x-4 gap-y-8 sm:grid-cols-2 md:gap-x-6 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product, index) => (
            <div key={index}>
              <a href="#" className="group relative mb-2 block h-96 overflow-hidden rounded-lg bg-gray-100 shadow-lg lg:mb-3">
                <img src={product.image} loading="lazy" alt={`Photo for ${product.name}`} className="h-full w-full object-cover object-center transition duration-200 group-hover:scale-110" />
                {product.discount || product.isNew ? (
                  <div className="absolute bottom-2 left-0 flex gap-2">
                    {product.discount && (
                      <span className="rounded-r-lg bg-red-500 px-3 py-1.5 text-sm font-semibold uppercase tracking-wider text-white">{product.discount}</span>
                    )}
                    {product.isNew && (
                      <span className="rounded-lg bg-white px-3 py-1.5 text-sm font-bold uppercase tracking-wider text-gray-800">New</span>
                    )}
                  </div>
                ) : null}
              </a>
              <div className="flex items-start justify-between gap-2 px-2">
                <div className="flex flex-col">
                  <a href="#" className="text-lg font-bold text-gray-800 transition duration-100 hover:text-gray-500 lg:text-xl">{product.name}</a>
                  <span className="text-gray-500">{product.brand}</span>
                </div>
                <div className="flex flex-col items-end">
                  <span className="font-bold text-gray-600 lg:text-lg">{product.price}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-red-500 line-through">{product.originalPrice}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProductGrid;