import {
  siAngular,
  siBootstrap,
  siCpanel,
  siCss,
  siDotnet,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siJira,
  siLaravel,
  siMysql,
  siOpenjdk,
  siPhp,
  siTypescript,
} from 'simple-icons';
import { Cloud, Code2, Database, MonitorSmartphone, SquareCode, Webhook, type LucideIcon } from 'lucide-react';

type BrandIcon = { kind: 'brand'; path: string; color: string };
type GlyphIcon = { kind: 'glyph'; Icon: LucideIcon; color: string };

/**
 * Brand logos come from Simple Icons (CC0). Microsoft product logos (Azure, SQL Server,
 * VS Code, Visual Studio) are not distributed by Simple Icons, so those use neutral
 * glyphs in the product's brand colour instead.
 * Colours are tuned for legibility on a dark background.
 */
const registry = {
  angular: { kind: 'brand', path: siAngular.path, color: '#e23a5a' },
  typescript: { kind: 'brand', path: siTypescript.path, color: '#3178c6' },
  javascript: { kind: 'brand', path: siJavascript.path, color: '#f7df1e' },
  html5: { kind: 'brand', path: siHtml5.path, color: '#e34f26' },
  css3: { kind: 'brand', path: siCss.path, color: '#2f7fe0' },
  bootstrap: { kind: 'brand', path: siBootstrap.path, color: '#8e5cf7' },
  laravel: { kind: 'brand', path: siLaravel.path, color: '#ff2d20' },
  php: { kind: 'brand', path: siPhp.path, color: '#8f93d0' },
  dotnet: { kind: 'brand', path: siDotnet.path, color: '#a78bfa' },
  java: { kind: 'brand', path: siOpenjdk.path, color: '#f0a33a' },
  mysql: { kind: 'brand', path: siMysql.path, color: '#5fb8ea' },
  git: { kind: 'brand', path: siGit.path, color: '#f05032' },
  github: { kind: 'brand', path: siGithub.path, color: '#f0f2f8' },
  jira: { kind: 'brand', path: siJira.path, color: '#2f86ff' },
  cpanel: { kind: 'brand', path: siCpanel.path, color: '#ff6c2c' },
  responsive: { kind: 'glyph', Icon: MonitorSmartphone, color: '#22d3ee' },
  api: { kind: 'glyph', Icon: Webhook, color: '#7aa2ff' },
  mssql: { kind: 'glyph', Icon: Database, color: '#e5484d' },
  vscode: { kind: 'glyph', Icon: Code2, color: '#3ba1f0' },
  visualstudio: { kind: 'glyph', Icon: SquareCode, color: '#a374e0' },
  azure: { kind: 'glyph', Icon: Cloud, color: '#2ea6f5' },
} satisfies Record<string, BrandIcon | GlyphIcon>;

export type IconKey = keyof typeof registry;

export function techColor(key: IconKey): string {
  return registry[key].color;
}

interface TechIconProps {
  name: IconKey;
  size?: number;
  className?: string;
  /** Render in brand colour (default) or currentColor. */
  colored?: boolean;
  title?: string;
}

export function TechIcon({ name, size = 24, className, colored = true, title }: TechIconProps) {
  const icon: BrandIcon | GlyphIcon = registry[name];
  const color = colored ? icon.color : 'currentColor';
  const a11y = title ? { role: 'img' as const, 'aria-label': title } : { 'aria-hidden': true as const };

  if (icon.kind === 'glyph') {
    const { Icon } = icon;
    return <Icon size={size} color={color} strokeWidth={1.8} className={className} {...a11y} />;
  }
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill={color} className={className} {...a11y}>
      <path d={icon.path} />
    </svg>
  );
}
