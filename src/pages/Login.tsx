import { Link, NavLink } from "react-router";

export default function Login() {
  return (
    <>
      <h1> 로그인 페이지 </h1>
      <Link to="http://localhost:8080/login">회원가입</Link>
      <button>
        <NavLink to={'/join'}>회원가입</NavLink>
      </button>
    </>
  );
}
