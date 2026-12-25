import "./registration-info.css";
import { getApplication } from "@/content/application-catalog.server";
import { registrationAction, type Registration } from "@/content/application-catalog";

type ActionProps = { primary?: boolean; label?: string; directory?: boolean; statusLabel?: string };

export function RegistrationButton({program, directory, statusLabel}: ActionProps & {program: Registration}) {
  const action = registrationAction(program);
  if (!action) return null;
  const caption = action.label;
  const name = program.name + " " + caption;
  const notice = !directory && program.notice && program.notice !== program.url && program.notice !== program.path && program.notice !== action.href
    ? <a className="pill" href={program.notice} target="_blank" rel="noopener noreferrer">모집 안내</a> : null;
  const external = action.href.startsWith("https://");
  const button = <a className={action.outline ? "pill" : "pill filled"} href={action.href} aria-label={name}
    data-registration={program.id}
    target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
    {caption}{external && <span className="sr-only"> (새 탭)</span>}
  </a>;
  if (directory) return button;
  return <>
    <span className="registration-info">
      <small>{program.id.startsWith("challenge-") ? program.id.split("-")[1] + "일 · " : ""}{statusLabel ? (action.status === "상시 모집" ? statusLabel : statusLabel + " · " + action.status) : action.status}</small>
      {button}
    </span>
    {notice}
  </>;
}

export async function ProgramAction({id, ...props}: ActionProps & {id: string}) {
  return <RegistrationButton program={await getApplication(id)} {...props} />;
}
