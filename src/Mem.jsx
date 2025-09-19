import './Mem.css'
import {useEffect, useState} from "react";
import axios from "axios";

function Mem() {

    let [list, setList] = useState([
        {'m_id': '1', 'm_name': '1', 'tel': '1', 'email': '1'},
        {'m_id': '2', 'm_name': '2', 'tel': '2', 'email': '2'},
        {'m_id': '3', 'm_name': '3', 'tel': '3', 'email': '3'}
    ])
    let [vo, setVo] = useState({'m_id': '.', 'm_name': '..', 'tel': '.', 'email': '..'})

    useEffect(() => {
        fn_list()
    }, []);

    const fn_list = async () => {
        let resp = await axios.get('http://localhost:8080/mem_list.ajax')
        console.log(resp)
        let _list = resp.data.list
        setList(_list)
    }

    const fn_one = async (e) => {
        let pm_id = e.target.dataset.m_id
        let resp = await axios.get('http://localhost:8080/mem_detail.ajax', {
            params: {
                m_id: pm_id
            }
        })
        let _vo = resp.data.vo
        setVo(_vo)
    }


    const fn_add = async () => {
        let resp = await axios.post('http://localhost:8080/mem_add.ajax', vo);
        let cnt = resp.data.cnt
        if (cnt == 1) {
            alert("정상적으로 추가되었습니다.");
            fn_list();
            setVo({'m_id': '', 'm_name': '', 'tel': '', 'email': ''})
        } else {
            alert("추가도중 문제가 생겼습니다.");
        }
    }
    const fn_mod = async () => {
        let resp = await axios.post('http://localhost:8080/mem_mod.ajax', vo);
        let cnt = resp.data.cnt
        if (cnt == 1) {
            alert("정상적으로 수정되었습니다.");
            fn_list();
            setVo({'m_id': '', 'm_name': '', 'tel': '', 'email': ''})
        } else {
            alert("수정도중 문제가 생겼습니다.");
        }
    }
    const fn_del = async () => {
        let flag_c = confirm("한번 지워진 데이터는 복구불가합니다.\n삭제하시렵니까?");
        if (!flag_c) {
            return
        }
        let resp = await axios.post('http://localhost:8080/mem_del.ajax', vo);
        let cnt = resp.data.cnt
        if (cnt == 1) {
            alert("정상적으로 삭제되었습니다.");
            setVo({'m_id': '', 'm_name': '', 'tel': '', 'email': ''})
            fn_list();
        } else {
            alert("삭제도중 문제가 생겼습니다.");
        }
    }


    return (
        <>
            <table>
                <thead>
                <tr>
                    <td>사번</td>
                    <td>이름</td>
                    <td>전화</td>
                    <td>이메일</td>
                </tr>
                </thead>
                <tbody>
                {list.map((vo, index) => (
                    <tr key={index}>
                        <td><a onClick={fn_one} data-m_id={vo.m_id}>{vo.m_id}</a></td>
                        <td>{vo.m_name}</td>
                        <td>{vo.tel}</td>
                        <td>{vo.email}</td>
                    </tr>

                ))}

                </tbody>
            </table>
            <table>
                <tbody>
                <tr>
                    <td>사번</td>
                    <td>
                        <input type="text" value={vo.m_id} onChange={(e) => {
                            setVo({...vo, ['m_id']: e.target.value})
                        }}/>
                    </td>
                </tr>
                <tr>
                    <td>이름</td>
                    <td>
                        <input type="text" value={vo.m_name} onChange={(e) => {
                            setVo({...vo, ['m_name']: e.target.value})
                        }}/>
                    </td>
                </tr>
                <tr>
                    <td>전화</td>
                    <td>
                        <input type="text" value={vo.tel} onChange={(e) => {
                            setVo({...vo, ['tel']: e.target.value})
                        }}/>
                    </td>
                </tr>
                <tr>
                    <td>이메일</td>
                    <td>
                        <input type="text" value={vo.email} onChange={(e) => {
                            setVo({...vo, ['email']: e.target.value})
                        }}/>
                    </td>
                </tr>
                <tr>
                    <td colSpan={2} pan="2">
                        <input type="button" value="추가" onClick={fn_add}/>
                        <input type="button" value="수정" onClick={fn_mod}/>
                        <input type="button" value="삭제" onClick={fn_del}/>
                    </td>
                </tr>
                </tbody>
            </table>
        </>
    )
}

export default Mem
