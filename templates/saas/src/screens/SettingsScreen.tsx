import { useState } from "react";
import { Card, CardHeader } from "../components/ui/display";
import { Button } from "../components/ui/Button";
import { Field, Input, Select, Switch } from "../components/ui/fields";

// TELA DE EXEMPLO — configurações com formulário e interrupções (switches).
export function SettingsScreen() {
  const [weekly, setWeekly] = useState(true);
  const [mentions, setMentions] = useState(true);
  const [saved, setSaved] = useState(false);

  return (
    <div data-proto-view="settings" className="grid gap-4 lg:grid-cols-2">
      <Card>
        <CardHeader title="Organização" />
        <form
          className="space-y-4 px-5 py-4"
          onSubmit={(event) => {
            event.preventDefault();
            setSaved(true);
          }}
        >
          <Field label="Nome da organização">
            <Input data-testid="settings-org-name" defaultValue="Estúdio Exemplo" />
          </Field>
          <Field label="Fuso horário">
            <Select data-testid="settings-timezone" defaultValue="sp">
              <option value="sp">América/São Paulo (UTC−3)</option>
              <option value="lisboa">Europa/Lisboa (UTC+0)</option>
              <option value="ny">América/Nova York (UTC−5)</option>
            </Select>
          </Field>
          <Field label="E-mail de contato" hint="Usado nos convites e nas notificações.">
            <Input data-testid="settings-email" type="email" defaultValue="contato@exemplo.com" />
          </Field>
          <div className="flex items-center gap-3">
            <Button type="submit" data-testid="settings-save">
              Salvar alterações
            </Button>
            {saved ? (
              <span role="status" className="text-sm text-ok">
                Alterações salvas.
              </span>
            ) : null}
          </div>
        </form>
      </Card>

      <Card>
        <CardHeader title="Notificações" />
        <ul className="divide-y divide-line">
          <li className="flex items-center justify-between gap-4 px-5 py-4">
            <div>
              <p className="text-sm font-medium">Resumo semanal</p>
              <p className="text-sm text-muted">Projetos, versões e comentários da semana, toda segunda.</p>
            </div>
            <Switch label="Resumo semanal" testId="settings-weekly" checked={weekly} onChange={setWeekly} />
          </li>
          <li className="flex items-center justify-between gap-4 px-5 py-4">
            <div>
              <p className="text-sm font-medium">Menções em comentários</p>
              <p className="text-sm text-muted">Avisar quando alguém mencionar você em um comentário.</p>
            </div>
            <Switch label="Menções em comentários" testId="settings-mentions" checked={mentions} onChange={setMentions} />
          </li>
        </ul>
      </Card>
    </div>
  );
}
