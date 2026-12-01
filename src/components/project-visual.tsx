import Image from "next/image";
import {
  ArrowUpRight,
  BookOpen,
  Bot,
  CalendarDays,
  Check,
  ChartNoAxesCombined,
  LayoutDashboard,
  MessageCircle,
  Network,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { Visual } from "@/data/content";

export function ProjectVisual({
  visual,
  title,
}: {
  visual: Visual;
  title: string;
}) {
  return (
    <div className={`project-visual visual-${visual}`} aria-hidden="true">
      {visual === "prpl" ? (
        <>
          <div className="prpl-wordmark">
            PRPL<span>THE BRIGHT SIDE.</span>
          </div>
          <div className="prpl-box">
            <span className="box-star">✳</span>
            <strong>PRPL</strong>
            <span>VIOLET WHITENING STRIPS</span>
            <div className="box-wave" />
            <small>
              A little purple.
              <br />A brighter smile.
            </small>
          </div>
          <div className="prpl-sticker">
            a brighter
            <br />
            <em>kind of smile.</em>
          </div>
          <span className="visual-caption">E-COMMERCE · MAROC</span>
        </>
      ) : null}
      {visual === "equerre" ? (
        <div className="dashboard-mock">
          <aside>
            <strong>
              équerre<span>.</span>
            </strong>
            <LayoutDashboard size={15} />
            <BookOpen size={15} />
            <CalendarDays size={15} />
            <MessageCircle size={15} />
            <span className="mock-avatar">Y</span>
          </aside>
          <div className="dashboard-main">
            <div className="mock-topbar">
              <span>Espace professeur</span>
              <span className="mock-round" />
            </div>
            <h3>Chaque progrès compte.</h3>
            <p>Une nouvelle journée pour apprendre.</p>
            <div className="mock-stats">
              <div>
                <small>Élèves</small>
                <strong>24</strong>
                <span>À accompagner</span>
              </div>
              <div>
                <small>Prochaine séance</small>
                <strong>14:30</strong>
                <span>Mathématiques</span>
              </div>
            </div>
            <div className="mock-chart">
              <span>La progression, en un regard</span>
              <div>
                {[30, 47, 38, 60, 52, 75, 66, 84, 78, 94].map((h, i) => (
                  <i key={i} style={{ height: `${h}%` }} />
                ))}
              </div>
            </div>
            <div className="mock-lesson">
              <span>
                <BookOpen size={14} /> Les fonctions et leurs variations
              </span>
              <span className="mock-pill">À réviser</span>
            </div>
          </div>
          <span className="mock-design-label">Concept d’interface</span>
        </div>
      ) : null}
      {visual === "onishi" ? (
        <>
          <div className="onishi-copy">
            <span>鮨 · ONISHI</span>
            <strong>
              Le Japon.
              <br />À votre table.
            </strong>
            <small>TÉMARA · CUISINE JAPONAISE</small>
          </div>
          <Image
            src="/projects/onishi.webp"
            alt=""
            width={1200}
            height={896}
            className="onishi-food"
          />
          <span className="onishi-seal">
            日<br />本
          </span>
        </>
      ) : null}
      {visual === "fitspace" ? (
        <>
          <Image
            src="/projects/fitspace.webp"
            alt=""
            fill
            sizes="(max-width: 700px) 100vw, 50vw"
            className="fitspace-photo"
          />
          <div className="fitspace-shade" />
          <span className="fitspace-brand">
            FIT<span>SPACE</span>®
          </span>
          <strong className="fitspace-title">
            YOUR PACE.
            <br />
            YOUR SPACE.
          </strong>
          <span className="fitspace-tag">
            PERSONAL TRAINING <ArrowUpRight size={15} />
          </span>
        </>
      ) : null}
      {visual === "brain" ? (
        <>
          <div className="science-grid" />
          <div className="brain-scan">
            <svg viewBox="0 0 220 240" fill="none">
              <path
                d="M109 25C81 5 54 29 51 46C25 47 16 79 28 95C5 118 20 148 34 157C25 188 52 213 70 205C77 232 105 227 110 213C115 230 148 230 155 207C182 213 203 186 188 162C213 145 211 116 192 101C211 76 188 47 169 47C161 22 133 9 112 26Z"
                fill="#28324d"
                stroke="#96b1e6"
                strokeWidth="2"
              />
              <path
                d="M110 30V213M79 37C60 62 90 70 78 97S49 123 67 149S62 186 83 202M141 39C165 69 131 79 143 100S177 120 158 151S169 183 138 204M39 82C51 78 62 87 60 99M34 128L56 131M179 73L161 80M181 137L167 134"
                stroke="#6b83ae"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <ellipse
                cx="145"
                cy="102"
                rx="23"
                ry="29"
                fill="#5b81ed"
                opacity=".6"
              />
              <ellipse
                cx="145"
                cy="102"
                rx="12"
                ry="16"
                fill="#b4cdff"
                opacity=".7"
              />
            </svg>
            <span className="scan-cross cross-one" />
            <span className="scan-cross cross-two" />
          </div>
          <div className="scan-info">
            <span className="science-eyebrow">COMPUTER VISION</span>
            <strong>
              Voir. Apprendre.
              <br />
              Expliquer.
            </strong>
            <span className="scan-model">
              EfficientNet-B0 <Check size={14} />
            </span>
          </div>
          <span className="science-footnote">
            ILLUSTRATION · CLASSIFICATION IRM
          </span>
        </>
      ) : null}
      {visual === "agent" || visual === "batch" ? (
        <>
          <div className="agent-heading">
            <span className="science-eyebrow">
              {visual === "agent" ? "AGENTIC AI" : "DISTRIBUTED SYSTEMS"}
            </span>
            <strong>
              {visual === "agent"
                ? "L’intelligence est collective."
                : "Un système. Plusieurs nœuds."}
            </strong>
          </div>
          <div className="agent-network">
            <div className="network-line line-one" />
            <div className="network-line line-two" />
            <div className="network-line line-three" />
            <div className="network-center">
              {visual === "agent" ? <Bot size={35} /> : <Network size={35} />}
            </div>
            <span className="network-node node-one">
              <BookOpen size={18} />
              {visual === "agent" ? "Recherche" : "REST"}
            </span>
            <span className="network-node node-two">
              <Sparkles size={18} />
              {visual === "agent" ? "Conception" : "Kafka"}
            </span>
            <span className="network-node node-three">
              <ShieldCheck size={18} />
              {visual === "agent" ? "Validation" : "Camunda"}
            </span>
          </div>
        </>
      ) : null}
      {visual === "art" ? (
        <>
          <span className="art-brand">
            elwarcha<span>Une autre idée de l’art.</span>
          </span>
          <div className="art-frame art-one" />
          <div className="art-frame art-two" />
          <div className="art-frame art-three" />
        </>
      ) : null}
      {visual === "satellite" ? (
        <>
          <div className="terrain">
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
          <span className="terrain-title">
            Marrakech—Safi<small>OBSERVER LES TERRITOIRES</small>
          </span>
        </>
      ) : null}
      {visual === "chart" ? (
        <>
          <ChartNoAxesCombined className="chart-visual-icon" size={88} />
          <strong className="chart-title">
            Des chiffres.
            <br />
            Une perspective.
          </strong>
          <div className="chart-bars">
            {[35, 52, 44, 63, 72, 60, 84, 95].map((v, i) => (
              <i key={i} style={{ height: `${v}%` }} />
            ))}
          </div>
          <span className="visual-caption">{title.toUpperCase()}</span>
        </>
      ) : null}
    </div>
  );
}
