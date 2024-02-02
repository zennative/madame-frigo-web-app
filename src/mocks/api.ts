import { http, HttpResponse } from "msw";
import { faker } from "@faker-js/faker";

export const handlers = [
  http.get("/api/uplink", () => {
    let d = new Date();

    const labels = faker.date.betweens({
      from: d.setHours(d.getHours() - 8),
      to: Date.now(),
      count: 80,
    });
    const resp = labels.map((d) => ({
      timestamp: d,
      metadata: "eui-2cf7f12024900409",
      uplink_data: {
        uplink_message: {
          decoded_payload: {
            counter_bin_0: faker.number.int({ min: 0, max: 2 }),
            counter_bin_1: faker.number.int({ min: 0, max: 2 }),
            counter_bin_2: faker.number.int({ min: 0, max: 2 }),
            counter_bin_3: faker.number.int({ min: 0, max: 1 }),
            temperature_0: faker.number.float({ min: 15, max: 16 }),
            temperature_1: faker.number.float({ min: 3, max: 5 }),
          },
        },
      },
    }));
    return HttpResponse.json(resp);
  }),
  http.get("/api/frigo", () => {
    return HttpResponse.json([
      {
        _id: "6584b719cad9645a1dcbbd04",
        name: "Helvetiaplatz",
        city: "Luzern",
        street: "Helvetiaplatz",
        latitude: 47.04562916656007,
        longitude: 8.30673549145025,
        zip: 6003,
        operator: "Alicia",
        operatorEmail: "alicia@birchler.ch",
        "device-eui": "eui-2cf7f12024900a99",
        links: [
          {
            link: "https://www.facebook.com/Madame-Frigo-Luzern-108996273790389/",
            description: "Facebook",
          },
        ],
      },
      {
        _id: "65854926907b726222474979",
        name: "Bourbaki",
        city: "Luzern",
        street: "Löwenplatz 11",
        latitude: 47.056945,
        longitude: 8.310723,
        zip: 6004,
        operator: "Claudia",
        operatorEmail: "claudia.estermann83@gmail.com",
        "device-eui": "eui-2cf7f12024900409",
        links: [
          {
            link: "https://www.facebook.com/madamefrigoluzern/",
            description: "Facebook",
          },
        ],
      },
      {
        _id: "65854abadf9e4c8fc01d9665",
        name: "Sentigarten",
        city: "Luzern",
        street: "Baselstrasse 21",
        latitude: 47.05194,
        longitude: 8.29726,
        zip: 6003,
        operator: "Raphael",
        operatorEmail: "rmeyer@sentitreff.ch",
        "device-eui": "eui-2cf7f1202490040b",
        links: [
          {
            link: "https://www.facebook.com/madamefrigoluzern/?show_switched_toast=0&show_invite_to_follow=0&show_switched_tooltip=0&show_podcast_settings=0&show_community_review_changes=0&show_community_rollback=0&show_follower_visibility_disclosure=0",
            description: "Facebook",
          },
        ],
      },
    ]);
  }),
];
