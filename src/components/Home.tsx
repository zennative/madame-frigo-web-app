import React, { FC } from "react";
import { Link } from "react-router-dom";

export const Home: FC = () => {

    return (
        <>
            <div className="container-fluid px-4">
                <h1 className="mt-4">Home</h1>
                <ol className="breadcrumb mb-4">
                    <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                </ol>
                <div className="card mb-4">
                    <div className="card-body">
                        <p className="mb-0">
                            Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}
