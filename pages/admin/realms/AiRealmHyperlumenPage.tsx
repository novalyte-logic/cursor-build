import RealmWrapper from "../../../components/admin/realms/RealmWrapper";
import RealmSwitcher from "../../../components/admin/realms/RealmSwitcher";
import AiHyperlumenField from "../../../components/admin/realms/Hyperlumen/AiHyperlumenField";

export default function AiRealmHyperlumenPage() {
  return (
    <RealmWrapper bg="linear-gradient(180deg,#000015,#000006)">
      <RealmSwitcher />

      <h1 className="text-3xl font-bold mb-4">Hyperluminal Origin Singularity</h1>
      <p className="text-text-secondary text-sm mb-8">
        The pre-causal realm of Novalyte™ AI — where hyperluminal intelligence
        first crystallized from formless potential into cascading origin rings.
      </p>

      <div className="h-[800px] rounded-xl border border-electric-blue/20 bg-black/40 p-4">
        <AiHyperlumenField />
      </div>
    </RealmWrapper>
  );
}