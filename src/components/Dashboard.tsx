import React, { FC, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Chart as ChartJS,
  LinearScale,
  CategoryScale,
  BarElement,
  PointElement,
  LineElement,
  Legend,
  Tooltip,
  TimeScale,
} from "chart.js";
import { Chart } from "react-chartjs-2";
import { faker } from "@faker-js/faker";
import "chartjs-adapter-date-fns";
import { UplinkType } from "../types/uplink";
import axios from "axios";
ChartJS.register(
  LinearScale,
  CategoryScale,
  BarElement,
  PointElement,
  LineElement,
  TimeScale,
  Legend,
  Tooltip
);
export const Dashboard: FC = () => {
  const [uplink, setUplink] = useState<UplinkType[]>([]);
  const [error, setError] = useState<any>(null);
  useEffect(() => {
    (async () => {
      try {
        const { data } = await axios.get("/api/uplink");
        setUplink(data);
        console.log("response", data);
      } catch (error) {
        console.error("error", error);
        setError(error);
      }
    })();
  }, []);
  const labels = uplink.map((d) => d.timestamp);
  const avg_ambient_temp = uplink
    .map((d) => d.uplink_data.uplink_message.decoded_payload.temperature_0)
    .reduce((sum, t, i) => (i * sum + t) / (i + 1), 0);
  const avg_frigo_temp = uplink
    .map((d) => d.uplink_data.uplink_message.decoded_payload.temperature_1)
    .reduce((sum, t, i) => (i * sum + t) / (i + 1), 0);
  const options = {
    maintainAspectRatio: false,
    scales: {
      x: {
        type: "time" as const,
        time: {
          unit: "hour" as const,
        },
      },
      tempScale: {
        display: "auto" as const,
        type: "linear" as const,
        position: "left" as const,
      },
      barScale: {
        display: "auto" as const,
        type: "linear" as const,
        position: "right" as const,
        suggestedMin: 0,
        suggestedMax: 10,
      },
    },
  };
  const data = {
    labels,
    datasets: [
      {
        type: "line" as const,
        label: "Kühlschranktemperatur in °C",
        borderColor: "#FFDF00",
        borderWidth: 2,
        fill: false,
        data: uplink.map((d) => ({
          x: d.timestamp,
          y: d.uplink_data.uplink_message.decoded_payload.temperature_1,
        })),
        yAxisID: "tempScale",
      },
      {
        type: "bar" as const,
        label: "Anzahl Türöffnungen",
        backgroundColor: "rgb(239,144,186)",
        data: uplink.map((d) => ({
          x: d.timestamp,
          y:
            d.uplink_data.uplink_message.decoded_payload.counter_bin_0 +
            d.uplink_data.uplink_message.decoded_payload.counter_bin_1 +
            d.uplink_data.uplink_message.decoded_payload.counter_bin_2 +
            d.uplink_data.uplink_message.decoded_payload.counter_bin_3,
        })),
        borderColor: "white",
        borderWidth: 2,
        barThickness: 8,
        yAxisID: "barScale",
      },
    ],
  };
  return (
    <div className="container-fluid px-4">
      <h1 className="mt-4">Dashboard</h1>
      <ol className="breadcrumb mb-4">
        <li className="breadcrumb-item">
          <Link to="/">Home</Link>
        </li>
        <li className="breadcrumb-item active">Dashboard</li>
      </ol>
      <div className="row row-cols-1 row-cols-md-3 g-4">
        <div className="col">
          <div className="card h-100">
            <div className="card-body">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="currentColor"
                className="bi bi-thermometer-snow"
                viewBox="0 0 16 16"
              >
                <path d="M5 12.5a1.5 1.5 0 1 1-2-1.415V9.5a.5.5 0 0 1 1 0v1.585A1.5 1.5 0 0 1 5 12.5" />
                <path d="M1 2.5a2.5 2.5 0 0 1 5 0v7.55a3.5 3.5 0 1 1-5 0zM3.5 1A1.5 1.5 0 0 0 2 2.5v7.987l-.167.15a2.5 2.5 0 1 0 3.333 0L5 10.486V2.5A1.5 1.5 0 0 0 3.5 1m5 1a.5.5 0 0 1 .5.5v1.293l.646-.647a.5.5 0 0 1 .708.708L9 5.207v1.927l1.669-.963.495-1.85a.5.5 0 1 1 .966.26l-.237.882 1.12-.646a.5.5 0 0 1 .5.866l-1.12.646.884.237a.5.5 0 1 1-.26.966l-1.848-.495L9.5 8l1.669.963 1.849-.495a.5.5 0 1 1 .258.966l-.883.237 1.12.646a.5.5 0 0 1-.5.866l-1.12-.646.237.883a.5.5 0 1 1-.966.258L10.67 9.83 9 8.866v1.927l1.354 1.353a.5.5 0 0 1-.708.708L9 12.207V13.5a.5.5 0 0 1-1 0v-11a.5.5 0 0 1 .5-.5" />
              </svg>
              <h5 className="card-title mt-2">
                {Intl.NumberFormat("de-CH", {
                  style: "unit",
                  unit: "celsius",
                  maximumFractionDigits: 1,
                }).format(avg_frigo_temp)}
              </h5>
              <p className="card-text">&Oslash; Temperatur Frigo</p>
            </div>
          </div>
        </div>
        <div className="col">
          <div className="card h-100">
            <div className="card-body">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="currentColor"
                className="bi bi-thermometer-half"
                viewBox="0 0 16 16"
              >
                <path d="M9.5 12.5a1.5 1.5 0 1 1-2-1.415V6.5a.5.5 0 0 1 1 0v4.585a1.5 1.5 0 0 1 1 1.415" />
                <path d="M5.5 2.5a2.5 2.5 0 0 1 5 0v7.55a3.5 3.5 0 1 1-5 0zM8 1a1.5 1.5 0 0 0-1.5 1.5v7.987l-.167.15a2.5 2.5 0 1 0 3.333 0l-.166-.15V2.5A1.5 1.5 0 0 0 8 1" />
              </svg>
              <h5 className="card-title mt-2">
                {Intl.NumberFormat("de-CH", {
                  style: "unit",
                  unit: "celsius",
                  maximumFractionDigits: 1,
                }).format(avg_ambient_temp)}
              </h5>
              <p className="card-text">&Oslash; Temperatur Frigo-Haus</p>
            </div>
          </div>
        </div>
        <div className="col">
          <div className="card h-100">
            <div className="card-body">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="currentColor"
                className="bi bi-door-open"
                viewBox="0 0 16 16"
              >
                <path d="M8.5 10c-.276 0-.5-.448-.5-1s.224-1 .5-1 .5.448.5 1-.224 1-.5 1" />
                <path d="M10.828.122A.5.5 0 0 1 11 .5V1h.5A1.5 1.5 0 0 1 13 2.5V15h1.5a.5.5 0 0 1 0 1h-13a.5.5 0 0 1 0-1H3V1.5a.5.5 0 0 1 .43-.495l7-1a.5.5 0 0 1 .398.117M11.5 2H11v13h1V2.5a.5.5 0 0 0-.5-.5M4 1.934V15h6V1.077z" />
              </svg>
              <h5 className="card-title mt-2">39 x</h5>
              <p className="card-text">
                &Oslash; Anzahl Türöffnungen letzte 24 Std.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="row mt-4">
        <div className="col">
          <div className="card">
            <div className="card-body">
              <Chart
                data={data}
                options={options}
                height="400px"
                type={"bar"}
              ></Chart>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
