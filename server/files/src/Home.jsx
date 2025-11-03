function Home() {
  return (
    <div>
      <h1>Welcome to My Amazon Affiliate Site</h1>
      <p>Find the best products and deals, handpicked for you!</p>
      <img src="https://images-na.ssl-images-amazon.com/images/I/81eA4dVYOgL._AC_SL1500_.jpg" alt="Featured" style={{width:300}} />
      <p>
        <a href="https://www.amazon.com/dp/B09G3HRMVB?tag=your-affiliate-id" target="_blank" rel="noopener noreferrer">
          Buy this featured product on Amazon
        </a>
      </p>
    </div>
  );
}

export default Home;