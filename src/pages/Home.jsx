import "./css/Home.css";

export default function Home() {
    return (
        <>
            <main>
                <div className="hero">
                    <div className="hero-content">
                        <h1>Aprende un nuevo idioma hoy</h1>
                        <p>
                            Clases interactivas y personalizadas para todos los
                            niveles.
                        </p>
                        <button>Comenzar Ahora</button>
                    </div>
                </div>
            </main>
            <section className="seccion-info">
                <div className="contenido-info">
                    <div className="info-maestra">
                        <div className="foto-maestra">
                            <img
                                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop"
                                alt="Maestra"
                            />
                        </div>
                        <div className="texto-info">
                            <h2>Acerca de mi</h2>
                            <p>
                                Lorem ipsum, dolor sit amet consectetur
                                adipisicing elit. Sit illo eum, accusantium
                                fugit laudantium praesentium quod commodi
                                aspernatur deserunt explicabo hic. Quam aut
                                perferendis eos accusamus quos quaerat minus
                                blanditiis.
                            </p>
                            <h2>Mis habilidades</h2>
                            <p>
                                Lorem ipsum dolor sit amet consectetur
                                adipisicing elit. Impedit aliquid quis rem
                                veniam dolorem ipsam quia inventore eius quaerat
                                provident harum, eaque ullam maxime pariatur
                                tenetur cupiditate amet molestiae sapiente.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
