import React from "react";
import { Link } from "react-router-dom";
import "./App.css";
import facebook from "./assets/face.png";
import google from "./assets/google.png";
import apple from "./assets/apple.png";

function App() {
  return (
    <div className="card">
      <h1 className="titulo">LOGIN</h1>

      <label className="rotulo" htmlFor="usuario">
        USUARIO:
      </label>
      <input className="campo" id="usuario" type="text" />

      <label className="rotulo" htmlFor="senha">
        SENHA:
      </label>
      <input className="campo" id="senha" type="password" />

      <div className="linha-opcoes">
        <label className="manter-conectado">
          <input type="checkbox" />
          <span>Manter conectado</span>
        </label>
        <a className="esqueceu" href="#">
          esqueceu a senha?
        </a>
      </div>

      <button className="botao-principal">ENTRAR</button>

      <p className="subtitulo-social">LOGAR COM</p>

      <div className="social-box">
        <img className="social-ico" src={facebook} alt="Facebook" />
        <img className="social-ico" src={google} alt="Google" />
        <img className="social-ico" src={apple} alt="Apple" />
      </div>

      <p className="ja-tem-conta">
        <small>NÃO TEM CONTA?</small>
        <Link className="link-inline" to="/cadastro">
          Inscrever-se
        </Link>
      </p>
    </div>
  );
}

export default App;
