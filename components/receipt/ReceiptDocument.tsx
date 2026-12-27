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
  item: { marginTop: 32, paddingVertical: 12, borderTopWidth: 1, borderBottomWidth: 1, borderColor: "#d5dfdb" },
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

// One PDF page with the details of a paid order.
export function ReceiptDocument({ order }: { order: Order }) {
  const { shippingAddress, seller } = order;
  // An order becomes "confirmed" at the moment it is paid.
  const paidAt = order.history?.find((step) => step.status === "confirmed")?.date ?? order.createdAt;

  return (
    <Document title={`Bechedaw receipt ${order._id}`}>
      <Page size="A4" style={styles.page}>
        <View style={styles.row}>
          <Text style={styles.logo}>Bechedaw</Text>
          <Text style={styles.title}>Receipt</Text>
        </View>

        <View style={[styles.section, styles.row]}>
          <Detail label="Order ID" value={order._id} />
          <Detail label="Payment date" value={formatDate(paidAt)} />
        </View>
        <View style={[styles.section, styles.row]}>
          <Detail
            label="Buyer"
            value={`${shippingAddress.name}\n${shippingAddress.phone}\n${shippingAddress.address}`}
          />
          <Detail label="Seller" value={seller?.businessName || seller?.name || "Bechedaw seller"} />
        </View>

        <View style={[styles.item, styles.row]}>
          <Text style={styles.column}>{order.listing?.title ?? "Product"}</Text>
          <Text>{formatPrice(order.amount)}</Text>
        </View>
        <View style={[styles.total, styles.row]}>
          <Text>Total paid</Text>
          <Text>{formatPrice(order.amount)}</Text>
        </View>

        <Text style={styles.note}>
          Paid online with Stripe. Transaction ID: {order.payment?.transactionId ?? "not available"}
        </Text>
      </Page>
    </Document>
  );
}
