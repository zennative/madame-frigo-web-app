export interface UplinkType {
  timestamp: Date;
  metadata: string;
  uplink_data: {
    uplink_message: {
      decoded_payload: {
        counter_bin_0: number;
        counter_bin_1: number;
        counter_bin_2: number;
        counter_bin_3: number;
        temperature_0: number;
        temperature_1: number;
      };
    };
  };
  _id: string;
  frigoId: string;
}
