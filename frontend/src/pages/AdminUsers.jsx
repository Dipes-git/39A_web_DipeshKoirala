//placebolder
import Container from "../components/layout/Container";
export default function AdminUsers() {
  return (
    <Container className="py-12">
      <h1 className="text-2xl font-bold text-slate-900">Admin Area</h1>
      <p className="mt-2 text-slate-600">
        only admin can see this.
      </p>
    </Container>
  );
}