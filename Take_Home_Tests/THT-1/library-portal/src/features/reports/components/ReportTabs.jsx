import Tabs from "../../../shared/components/Tabs";
import { REPORT_TABS } from "../../../utils/constants";

export default function ReportTabs({ active, onChange }) {
  return <Tabs tabs={REPORT_TABS} active={active} onChange={onChange} />;
}
