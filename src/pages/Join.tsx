import { NavLink } from "react-router";

export default function Join() {
    return(<>
        <h1>회원 가입</h1>
        <NavLink to={'/login'}>취소</NavLink>
    </>)
}