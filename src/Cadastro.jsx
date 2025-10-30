import React from "react";
import { Link } from "react-router-dom";
import "./App.css";
import facebook from "./assets/face.png";
import google from "./assets/google.png";
import apple from "./assets/apple.png";

function Cadastro() {
  return (
    <div className="card">
      <h1 className="titulo">CADASTRO</h1>

      <label className="rotulo" htmlFor="nome">
        NOME:
      </label>
      <input className="campo" id="nome" type="text" />

      <label className="rotulo" htmlFor="email">
        E-MAIL:
      </label>
      <input className="campo" id="email" type="email" />

      <label className="rotulo" htmlFor="cpf">
        CPF:
      </label>
      <input className="campo" id="cpf" type="text" />

      <div className="linha-usuario-senha">
        <div className="col-metade">
          <label className="rotulo" htmlFor="usuarioCad">
            USUARIO:
          </label>
          <input className="campo" id="usuarioCad" type="text" />
        </div>
        <div className="col-metade">
          <label className="rotulo" htmlFor="senhaCad">
            SENHA:
          </label>
          <input className="campo" id="senhaCad" type="password" />
        </div>
      </div>

      <button className="botao-principal">CADASTRAR</button>

      <p className="subtitulo-social">LOGAR COM</p>

      <div className="social-box">
        <img className="social-ico" src={facebook} alt="Facebook" />
        <img className="social-ico" src={google} alt="Google" />
        <img className="social-ico" src={apple} alt="Apple" />
      </div>

      <p className="ja-tem-conta">
        <small>JA TEM CONTA?</small>
        <Link className="link-inline" to="/">
          Logar
        </Link>
      </p>
    </div>
  );
}

export default Cadastro;
