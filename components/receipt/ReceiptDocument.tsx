import { Document, Font, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import { formatDate, formatPrice } from "@/lib/format";
import type { Order } from "@/lib/types";

// The built-in PDF fonts have no Bangla letters and no ৳ sign, so we use our own font.
Font.register({
  family: "Hind Siliguri",
  fonts: [
    { src: "/fonts/HindSiliguri-Regular.ttf" },
    { src: "/fonts/HindSiliguri-Bold.ttf", fontWeight: "bold" },
  ],
});
// Without this, long words are cut with a hyphen.
Font.registerHyphenationCallback((word) => [word]);

const styles = StyleSheet.create({
  page: { padding: 48, fontFamily: "Hind Siliguri", fontSize: 11, lineHeight: 1.5, color: "#0b1f1a" },
  row: { flexDirection: "row", justifyContent: "space-between", gap: 24 },
  logo: { fontSize: 20, fontWeight: "bold", color: "#005c46" },
  title: { fontSize: 20, fontWeight: "bold" },
  section: { marginTop: 28 },
  column: { flex: 1 },
  label: { fontSize: 9, color: "#55655f" },
  bold: { fontWeight: "bold" },
  items: { marginTop: 32, borderTopWidth: 1, borderColor: "#d5dfdb" },
  item: { paddingVertical: 12, borderBottomWidth: 1, borderColor: "#d5dfdb" },
  total: { marginTop: 12, fontSize: 14, fontWeight: "bold" },
  note: { marginTop: 40, fontSize: 9, color: "#55655f" },
});

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.column}>
      <Text style={styles.label}>{label}</Text>
      <Text>{value}</Text>
    </View>
  );
}

// One receipt for one or more paid orders. Orders from the cart are paid together, so they can share a receipt.
export function ReceiptDocument({ orders }: { orders: Order[] }) {
  // Orders from one payment have the same buyer, address and date.
  const [firstOrder] = orders;
  const { shippingAddress } = firstOrder;
  // An order becomes "confirmed" at the moment it is paid.
  const paidAt = firstOrder.history?.find((step) => step.status === "confirmed")?.date ?? firstOrder.createdAt;
  const total = orders.reduce((sum, order) => sum + order.amount, 0);

  return (
    <Document title="Bechedaw receipt">
      <Page size="A4" style={styles.page}>
        <View style={styles.row}>
          <Text style={styles.logo}>Bechedaw</Text>
          <Text style={styles.title}>Receipt</Text>
        </View>

        <View style={[styles.section, styles.row]}>
          <Detail
            label="Buyer"
            value={`${shippingAddress.name}\n${shippingAddress.phone}\n${shippingAddress.address}`}
          />
          <Detail label="Payment date" value={formatDate(paidAt)} />
        </View>

        <View style={styles.items}>
          {orders.map((order) => (
            // wrap={false} never cuts one product into two pages.
            <View key={order._id} style={[styles.item, styles.row]} wrap={false}>
              <View style={styles.column}>
                <Text style={styles.bold}>{order.listing?.title ?? "Product"}</Text>
                <Text>Sold by {order.seller?.businessName || order.seller?.name || "Bechedaw seller"}</Text>
                <Text style={styles.label}>Order ID: {order._id}</Text>
                <Text style={styles.label}>Transaction ID: {order.payment?.transactionId ?? "not available"}</Text>
              </View>
              <Text>{formatPrice(order.amount)}</Text>
            </View>
          ))}
        </View>
        <View style={[styles.total, styles.row]}>
          <Text>Total paid</Text>
          <Text>{formatPrice(total)}</Text>
        </View>

        <Text style={styles.note}>Paid online with Stripe. Refunded products are not on this receipt.</Text>
      </Page>
    </Document>
  );
}
