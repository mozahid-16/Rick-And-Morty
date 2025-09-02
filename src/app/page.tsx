
import bgImage from "../../public/assets/home-background.svg"

export default function Home() {
  return (
    <div  className="min-h-screen bg-cover bg-center"
      style={{ backgroundImage: `url(${bgImage})` }}>
        <h2 style={{ fontFamily: 'var(--font-tt-travels)' }}>hello</h2>
      
    </div>
  );
}
