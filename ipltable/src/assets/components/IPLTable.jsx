import axios from 'axios'
import React, { useEffect, useState } from 'react'

const IPLTable = () => {
    const [data, setData] = useState([]);
    async function fetchData(){
        const response = (await axios.get('https://my-json-server.typicode.com/FreSauce/json-ipl/data')).data;
        setData(response);
    }
    useEffect(()=>{fetchData()},[])
  return (
    <table border="2">
        <thead>
            <tr>
                <th>S.NO</th>
                <th>Team</th>
                <th>Matches</th>
                <th>Won</th>
                <th>Lost</th>
                <th>Tied</th>
                <th>NRR</th>
                <th>Points</th>
            </tr>
        </thead>
        <tbody>
            {data.map((item,idx)=> <tr key={idx}>
                <td>{idx+1}</td>
                <td>{item.Team}</td>
                <td>{item.Matches}</td>
                <td>{item.Won}</td>
                <td>{item.Lost}</td>
                <td>{item.Tied}</td>
                <td>{item.NRR}</td>
                <td>{item.Points}</td>
            </tr>)}
        </tbody>
    </table>
  )
}

export default IPLTable
