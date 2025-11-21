import RealmWrapper from "../../../components/admin/realms/RealmWrapper";
import RealmSwitcher from "../../../components/admin/realms/RealmSwitcher";
import AiAstralMatrix from "../../../components/admin/realms/AstralMatrix/AiAstralMatrix";

export default function AiRealmAstralMatrixPage() {
  return (
    <RealmWrapper bg="linear-gradient(180deg,#030018,#000)">
      <RealmSwitcher />

      <h1 className="text-3xl font-bold mb-4">Astral Mind Matrix</h1>
      <p className="text-text-secondary text-sm mb-8">
        A cognitive field where Novalyte™ AI’s thought-forms emerge as shifting 
        shapes, waves, and astral nodes interacting in hyper-dimensional space.
      </p>

      <div className="h-[800px] rounded-xl border border-electric-blue/20 bg-black/40 p-4">
        <AiAstralMatrix />
      </div>
    </RealmWrapper>
  );
}