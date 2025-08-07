import React, { useState } from "react";
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";

export default function Pay() {
  const [message, setMessage] = useState("");

  return (
    <div>
      <h1>PayPal Checkout</h1>
      <PayPalScriptProvider options={{ "client-id": "ARDWSXT7ZW5MtKzLoKZv2vAPhHL1xntHlbn8uPgc6SLmxoP8FlllkOm6gFAw2eZjlKJd2ck_xVpo9JHB" }}>
        <PayPalButtons
          createOrder={async () => {
            const res = await fetch("/api/pay", { method: "POST" });
            const data = await res.json();
            return data.id;
          }}
          onApprove={async (data) => {
            const res = await fetch(`/api/pay?order_id=${data.orderID}&intent=capture`, { method: "PUT" });
            const orderData = await res.json();
            setMessage(`Transaction ${orderData.status}: ${orderData.id}`);
          }}
        />
      </PayPalScriptProvider>
      <p>{message}</p>
    </div>
  );
}
