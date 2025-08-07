import axios from "axios";

const client_id = "VOTRE_CLIENT_ID";
const client_secret = "VOTRE_CLIENT_SECRET";
const endpoint_url = "https://api-m.sandbox.paypal.com";

const get_access_token = async () => {
  const auth = Buffer.from(`${client_id}:${client_secret}`).toString("base64");
  const data = "grant_type=client_credentials";
  const options = { headers: { Authorization: `Basic ${auth}` } };
  const res = await axios.post(`${endpoint_url}/v1/oauth2/token`, data, options);
  return res.data.access_token;
};

export default async function handler(req, res) {
  if (req.method === "POST") {
    const token = await get_access_token();
    const order_data = {
      intent: "CAPTURE",
      purchase_units: [{ amount: { currency_code: "USD", value: "1.00" } }]
    };
    const options = { headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" } };
    const paypalRes = await axios.post(`${endpoint_url}/v2/checkout/orders`, order_data, options);
    res.status(200).json(paypalRes.data);
  }

  if (req.method === "PUT") {
    const token = await get_access_token();
    const { order_id, intent } = req.query;
    const options = { headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" } };
    const paypalRes = await axios.post(`${endpoint_url}/v2/checkout/orders/${order_id}/${intent}`, {}, options);
    res.status(200).json(paypalRes.data);
  }
}
