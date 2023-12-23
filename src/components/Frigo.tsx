import React, { FC, useState, useEffect } from "react";
import axios from 'axios';
import { FrigoType } from "../types/frigo";

export const Frigo: FC = () => {

    const [frigos, setFrigos] = useState<FrigoType[]>([]);
    const [error, setError] = useState<any>(null);

    useEffect(() => {
        (async () => {
            try {
                const { data } = await axios.get('/frigo');
                setFrigos(data);
                console.log('response', data);
            } catch (error) {
                console.log('error', error);
                setError(error);
            }
        })();
    }, []);

    if (error !== null) {
        return <div>Es ist ein Fehler aufgetreten: {error.name} {error.code} {error.message}</div>;
    } else if (frigos.length === 0) {
        return <div>Keine Frigos gefunden</div>;
    } else {
        return (
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>City</th>
                        <th>Operator</th>
                    </tr>
                </thead>
                <tbody>
                    {frigos.map((frigo) => (
                        <tr key={frigo._id}>
                            <td>{frigo._id}</td>
                            <td>{frigo.name}</td>
                            <td>{frigo.city}</td>
                            <td>{frigo.operator}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        );
    }
}
