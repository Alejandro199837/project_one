import logo from './logo.svg';
import './App.css';
import Footer from './componentes/Footer';
import Menu from './componentes/Menu';
function App() {
  return (
    <div className="App">
      <header>
        <h1>Project #1</h1>
      </header>
      <Menu />
      <main>
        <h2>Hades 66</h2>
        <p>Hades 66, cuyo nombre real es Ángel Yamil Santiago Vázquez, es un rapero y cantante urbano
           de Guaynabo, Puerto Rico. Su estilo mezcla trap, rap y hip hop, con una propuesta oscura y 
           callejera que lo ha posicionado como una de las nuevas promesas del género. En 2023 lanzó 
           su primer álbum El 6EI66EI6, y desde entonces ha logrado éxitos como Emociones —con más de
            100 millones de reproducciones— y Pacto.</p>
        <img src="https://images.steamusercontent.com/ugc/2474245935569505368/876556D6E3CCA11A3A82434AE954B3CAF5C4C9DE/?imw=637&imh=358&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=true" />
      </main>
      <Footer />
      
    </div>
  );
}

export default App;
