import React, { FC, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from 'axios';
import { FrigoType } from "../types/frigo";

export const Frigo: FC = () => {

    const [frigos, setFrigos] = useState<FrigoType[]>([]);
    const [error, setError] = useState<any>(null);
    const jsxRes = '';

    useEffect(() => {
        (async () => {
            try {
                const { data } = await axios.get('/api/frigo');
                setFrigos(data);
                console.log('response', data);
            } catch (error) {
                console.error('error', error);
                setError(error);
            }
        })();
    }, []);

    return (
        <div className="container-fluid px-4">
            <h1 className="mt-4">Frigos</h1>
            <ol className="breadcrumb mb-4">
                <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                <li className="breadcrumb-item active">Frigos</li>
            </ol>
            {error !== null && (
                <div>Es ist ein Fehler aufgetreten: {error.name} {error.code} {error.message}</div>
            )}
            {frigos.length === 0 && <div>Keine Frigos gefunden</div>}
            {frigos.length > 0 && (
                <table className="table table-striped">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>City</th>
                            <th>Operator</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {frigos.map((frigo) => (
                            <tr key={frigo._id}>
                                <td>{frigo._id}</td>
                                <td>{frigo.name}</td>
                                <td>{frigo.city}</td>
                                <td>{frigo.operator}</td>
                                <td>
                                    <Link to="#">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-pencil" viewBox="0 0 16 16">
                                            <path d="M12.146.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1 0 .708l-10 10a.5.5 0 0 1-.168.11l-5 2a.5.5 0 0 1-.65-.65l2-5a.5.5 0 0 1 .11-.168zM11.207 2.5 13.5 4.793 14.793 3.5 12.5 1.207zm1.586 3L10.5 3.207 4 9.707V10h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.293zm-9.761 5.175-.106.106-1.528 3.821 3.821-1.528.106-.106A.5.5 0 0 1 5 12.5V12h-.5a.5.5 0 0 1-.5-.5V11h-.5a.5.5 0 0 1-.468-.325" />
                                        </svg>
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}
