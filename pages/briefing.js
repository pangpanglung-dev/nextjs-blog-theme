import Head from 'next/head';
import { useEffect } from 'react';

export default function Briefing() {
  useEffect(() => {
    const expandBtn = document.getElementById('expandAll');
    const collapseBtn = document.getElementById('collapseAll');
    const getDetails = () => Array.from(document.querySelectorAll('details.readout'));

    const handleExpand = () => {
      getDetails().forEach((d) => (d.open = true));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleCollapse = () => {
      getDetails().forEach((d) => (d.open = false));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    expandBtn?.addEventListener('click', handleExpand);
    collapseBtn?.addEventListener('click', handleCollapse);

    return () => {
      expandBtn?.removeEventListener('click', handleExpand);
      collapseBtn?.removeEventListener('click', handleCollapse);
    };
  }, []);

  return (
    <>
      <Head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <title>每日 Pre-Work Briefing 流程圖（手機拍片版）</title>
      </Head>
      <style jsx global>{`
        /* Override _document body styles for this page */
        body.briefing-page {
          margin: 0;
          font-family: system-ui, -apple-system, 'Segoe UI', Roboto,
            'Noto Sans HK', 'PingFang HK', 'Microsoft JhengHei', Arial,
            sans-serif;
          background: radial-gradient(
              1200px 600px at 30% -10%,
              rgba(125, 211, 252, 0.2),
              transparent 60%
            ),
            radial-gradient(
              900px 500px at 80% 20%,
              rgba(52, 211, 153, 0.14),
              transparent 55%
            ),
            linear-gradient(180deg, #070b14, #0b1220);
          color: #e9f0ff;
          font-size: 16px;
          line-height: 1.5;
        }
        .briefing-page * {
          box-sizing: border-box;
        }
        .briefing-wrap {
          max-width: 920px;
          margin: 0 auto;
          padding: 18px 14px 44px;
        }
        .briefing-header {
          position: sticky;
          top: 0;
          z-index: 5;
          backdrop-filter: blur(10px);
          background: linear-gradient(
            180deg,
            rgba(11, 18, 32, 0.92),
            rgba(11, 18, 32, 0.7)
          );
          border-bottom: 1px solid rgba(233, 240, 255, 0.1);
          margin: -18px -14px 14px;
          padding: 14px 14px 12px;
        }
        .briefing-title {
          display: flex;
          gap: 12px;
          align-items: flex-start;
          justify-content: space-between;
          flex-wrap: wrap;
        }
        .briefing-page h1 {
          font-size: 18px;
          margin: 0;
          letter-spacing: 0.3px;
          line-height: 1.2;
          color: #e9f0ff;
          text-align: left;
        }
        .briefing-sub {
          font-size: 12px;
          color: #b9c7e6;
          margin-top: 6px;
          line-height: 1.25;
        }
        .briefing-meta {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          justify-content: flex-end;
          align-items: center;
        }
        .briefing-pill {
          font-size: 12px;
          padding: 8px 10px;
          border-radius: 999px;
          background: rgba(233, 240, 255, 0.06);
          border: 1px solid rgba(233, 240, 255, 0.14);
          color: #b9c7e6;
          white-space: nowrap;
        }
        .briefing-hint {
          margin-top: 10px;
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
        }
        .briefing-smallnote {
          font-size: 12px;
          color: #b9c7e6;
          line-height: 1.35;
          max-width: 520px;
        }
        .briefing-controls {
          display: flex;
          gap: 8px;
          align-items: center;
        }
        .briefing-page button {
          appearance: none;
          border: 1px solid rgba(233, 240, 255, 0.18);
          background: rgba(233, 240, 255, 0.06);
          color: #e9f0ff;
          padding: 8px 10px;
          border-radius: 10px;
          font-size: 12px;
          cursor: pointer;
        }
        .briefing-page button:active {
          transform: translateY(1px);
        }
        .briefing-page button.primary {
          border-color: rgba(125, 211, 252, 0.35);
          background: rgba(125, 211, 252, 0.1);
        }

        /* Flow */
        .briefing-flow {
          position: relative;
          padding-left: 34px;
        }
        .briefing-spine {
          position: absolute;
          left: 14px;
          top: 8px;
          bottom: 8px;
          width: 2px;
          background: linear-gradient(
            180deg,
            rgba(125, 211, 252, 0.55),
            rgba(233, 240, 255, 0.12)
          );
          border-radius: 99px;
          opacity: 0.9;
        }
        .briefing-step {
          position: relative;
          margin: 14px 0;
        }
        .briefing-node {
          position: absolute;
          left: 6px;
          top: 16px;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: rgba(125, 211, 252, 0.2);
          border: 2px solid rgba(125, 211, 252, 0.7);
          box-shadow: 0 0 0 4px rgba(125, 211, 252, 0.1);
        }
        .briefing-card {
          background: linear-gradient(
            180deg,
            rgba(16, 42, 82, 0.92),
            rgba(15, 27, 51, 0.92)
          );
          border: 1px solid rgba(233, 240, 255, 0.12);
          border-radius: 16px;
          box-shadow: 0 12px 32px rgba(0, 0, 0, 0.35);
          overflow: hidden;
        }
        .briefing-card .b-head {
          padding: 14px 14px 10px;
          background: linear-gradient(
            90deg,
            rgba(125, 211, 252, 0.14),
            transparent 55%
          );
          border-bottom: 1px solid rgba(233, 240, 255, 0.1);
        }
        .briefing-kicker {
          display: flex;
          gap: 10px;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
        }
        .briefing-badge {
          font-size: 12px;
          padding: 6px 10px;
          border-radius: 999px;
          background: rgba(233, 240, 255, 0.06);
          border: 1px solid rgba(233, 240, 255, 0.14);
          color: #b9c7e6;
        }
        .briefing-step h2 {
          margin: 8px 0 0;
          font-size: 16px;
          line-height: 1.25;
          letter-spacing: 0.2px;
          color: #e9f0ff;
        }
        .briefing-body {
          padding: 12px 14px 14px;
        }
        .briefing-body ul {
          margin: 0;
          padding-left: 18px;
          color: #e9f0ff;
          line-height: 1.5;
          font-size: 14px;
        }
        .briefing-body li {
          margin: 6px 0;
        }
        .briefing-inline {
          color: #b9c7e6;
          font-size: 12px;
          line-height: 1.45;
          margin-top: 10px;
        }
        .briefing-quote {
          margin-top: 10px;
          padding: 10px 12px;
          border-radius: 12px;
          background: rgba(233, 240, 255, 0.05);
          border: 1px dashed rgba(233, 240, 255, 0.18);
          color: #b9c7e6;
          font-size: 12px;
          line-height: 1.5;
          white-space: pre-wrap;
        }

        /* Branch (permit) */
        .briefing-branchWrap {
          margin-top: 12px;
          border-radius: 14px;
          border: 1px solid rgba(233, 240, 255, 0.12);
          overflow: hidden;
          background: rgba(15, 36, 71, 0.55);
        }
        .briefing-branchTop {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 10px 12px;
          background: linear-gradient(
            90deg,
            rgba(251, 191, 36, 0.16),
            transparent 60%
          );
          border-bottom: 1px solid rgba(233, 240, 255, 0.1);
        }
        .briefing-diamond {
          width: 12px;
          height: 12px;
          background: rgba(251, 191, 36, 0.3);
          border: 1px solid rgba(251, 191, 36, 0.75);
          transform: rotate(45deg);
          margin-right: 8px;
          flex: 0 0 auto;
        }
        .briefing-branchTitle {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          color: #e9f0ff;
          line-height: 1.25;
        }
        .briefing-branchHint {
          font-size: 12px;
          color: #b9c7e6;
          white-space: nowrap;
        }
        .briefing-branches {
          display: grid;
          grid-template-columns: 1fr;
          gap: 10px;
          padding: 10px 12px 12px;
        }
        @media (min-width: 720px) {
          .briefing-branches {
            grid-template-columns: 1fr 1fr;
          }
        }
        .briefing-branchCard {
          border-radius: 14px;
          border: 1px solid rgba(233, 240, 255, 0.12);
          background: rgba(11, 18, 32, 0.4);
          padding: 10px 10px 8px;
        }
        .briefing-branchCard .tagRow {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 8px;
          flex-wrap: wrap;
        }
        .briefing-tag {
          font-size: 12px;
          padding: 6px 10px;
          border-radius: 999px;
          border: 1px solid rgba(233, 240, 255, 0.16);
          color: #b9c7e6;
          background: rgba(233, 240, 255, 0.04);
        }
        .briefing-tag.good {
          border-color: rgba(52, 211, 153, 0.35);
          background: rgba(52, 211, 153, 0.1);
          color: #c7f9e6;
        }
        .briefing-tag.warn {
          border-color: rgba(251, 191, 36, 0.35);
          background: rgba(251, 191, 36, 0.1);
          color: #ffe9b5;
        }
        .briefing-branchCard ul {
          font-size: 13px;
          color: #e9f0ff;
        }
        .briefing-branchCard li {
          margin: 5px 0;
        }

        /* Checklist grid */
        .briefing-checkGrid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 10px;
          margin-top: 12px;
        }
        @media (min-width: 720px) {
          .briefing-checkGrid {
            grid-template-columns: 1fr 1fr;
          }
        }
        .briefing-checkItem {
          border-radius: 14px;
          border: 1px solid rgba(233, 240, 255, 0.12);
          background: rgba(11, 18, 32, 0.38);
          padding: 10px 10px 10px;
        }
        .briefing-checkItem .q {
          font-size: 13px;
          margin: 0 0 8px;
          color: #e9f0ff;
        }
        .briefing-boxes {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }
        .briefing-box {
          width: 22px;
          height: 22px;
          border-radius: 6px;
          border: 1px solid rgba(233, 240, 255, 0.2);
          background: rgba(233, 240, 255, 0.04);
        }

        /* Footer */
        .briefing-footer {
          margin-top: 16px;
          color: #b9c7e6;
          font-size: 12px;
          line-height: 1.4;
          opacity: 0.95;
        }
        .briefing-printNote {
          margin-top: 8px;
          padding: 10px 12px;
          border-radius: 12px;
          border: 1px solid rgba(233, 240, 255, 0.12);
          background: rgba(233, 240, 255, 0.04);
        }

        /* Print */
        @media print {
          .briefing-header {
            position: relative;
            backdrop-filter: none;
          }
          body.briefing-page {
            background: #fff;
            color: #111;
          }
          .briefing-wrap {
            max-width: none;
          }
          .briefing-card,
          .briefing-branchWrap,
          .briefing-checkItem,
          .briefing-printNote {
            box-shadow: none;
            border-color: #ddd;
          }
          .briefing-spine {
            background: #bbb;
          }
          .briefing-node {
            border-color: #666;
            background: #fff;
            box-shadow: none;
          }
          .briefing-pill,
          .briefing-page button {
            display: none;
          }
          .briefing-title {
            justify-content: flex-start;
          }
          .briefing-sub,
          .briefing-smallnote,
          .briefing-footer {
            color: #444;
          }
          .briefing-badge,
          .briefing-tag {
            border-color: #ddd;
            color: #333;
            background: #f7f7f7;
          }
          .briefing-tag.good,
          .briefing-tag.warn {
            background: #f7f7f7;
            color: #333;
          }
        }
      `}</style>
      <BodyClassManager className="briefing-page" />
      <div className="briefing-wrap">
        <header className="briefing-header">
          <div className="briefing-title">
            <div>
              <h1>每日 Pre-Work Briefing 流程圖（手機拍片照讀版）</h1>
            </div>
          </div>
          <div className="briefing-hint">
            <div className="briefing-smallnote">
              建議拍片：鏡頭先影你，再影工作面（第 4 段）；涉及吊運/高處/熱工/密閉空間就跟住第
              6 段逐項對證。
            </div>
            <div className="briefing-controls">
              <button className="primary" id="expandAll">
                展開全部照讀句
              </button>
              <button id="collapseAll">收起照讀句</button>
            </div>
          </div>
        </header>

        <main className="briefing-flow" aria-label="Pre-work briefing flow">
          <div className="briefing-spine" aria-hidden="true"></div>

          {/* Step 1 */}
          <section className="briefing-step">
            <div className="briefing-node" aria-hidden="true"></div>
            <div className="briefing-card">
              <div className="b-head">
                <div className="briefing-kicker">
                  <span className="briefing-badge">1 / 10</span>
                  <span className="briefing-badge">開場</span>
                </div>
                <h2>開場：日期時間、公司、位置、工序、Permit 提醒</h2>
              </div>
              <div className="briefing-body">
                <ul>
                  <li>講清楚：日期／時間／主持人／分判公司</li>
                  <li>講清楚：工作位置（樓層、區域、室內/露天）</li>
                  <li>
                    講清楚：主要工作內容 +
                    涉及工序（吊運/高處/平台架/鑽孔/熱工等）
                  </li>
                  <li>
                    如涉及許可證工序：先確認文件、證書、現場條件先開工
                  </li>
                </ul>
                <details className="readout">
                  <summary className="briefing-inline">
                    ▶ 展開「照讀句」
                  </summary>
                  <div className="briefing-quote">{`「大家好，今日係 ____ 年 ____ 月 ____ 日，時間係 ____。
今日參與工作嘅分判公司係 ____。
今日由我 ____ 負責主持呢次 pre-work briefing。
今日工作位置係 ____ 樓 ____ 區 ____，屬於 ____（室內 / 露天）工作位置。
今日主要工作內容係 ____。
今日涉及嘅工序包括 ____（例如吊運、高處工作、平台架安裝、鑽孔、熱工等）。
如今日工序涉及工作許可證，例如 lifting permit、work at height permit、hot work permit 等，我哋會先確認文件、證書及現場條件都符合要求，先可以開工。」`}</div>
                </details>
              </div>
            </div>
          </section>

          {/* Step 2 */}
          <section className="briefing-step">
            <div className="briefing-node" aria-hidden="true"></div>
            <div className="briefing-card">
              <div className="b-head">
                <div className="briefing-kicker">
                  <span className="briefing-badge">2 / 10</span>
                  <span className="briefing-badge">具體工作安排</span>
                </div>
                <h2>
                  具體工作內容：講到「做乜、喺邊、幾大、幾高、點吊/點鑽」
                </h2>
              </div>
              <div className="briefing-body">
                <ul>
                  <li>
                    唔講籠統，講明「具體做法」：例如平台架尺寸、安裝點、次序
                  </li>
                  <li>如離地：高度約幾多米、上落方法、掛點/平台</li>
                  <li>
                    如吊運：吊物、起點→終點、吊機位置、路線、落貨/接料位、圍封範圍
                  </li>
                  <li>
                    如鑽孔：位置、孔數、用途；如有 permit：講明「已/未確認」
                  </li>
                </ul>
                <details className="readout">
                  <summary className="briefing-inline">
                    ▶ 展開「照讀句」
                  </summary>
                  <div className="briefing-quote">{`「我而家講清楚今日工作安排。
例如：今日會喺 ____ 位置安裝平台架，平台架尺寸大約係 ____ 高、 闊、____ 長。
相關工序會涉及 / 唔涉及離地工作，高度大約係 ____ 米。
如有吊運，今日吊運物件係 ____，由 ____ 吊去 ____。
吊機位置喺 ____，吊運路線會經過 ____，落貨 / 接料位置喺 ____。
現場會做圍封，範圍係 。
如有鑽孔，係喺 ____ 位置鑽 ____ 孔，作為 ____ 用途。
如涉及許可證工序，今日已確認 / 未確認以下 permit：。」`}</div>
                </details>
              </div>
            </div>
          </section>

          {/* Step 3 */}
          <section className="briefing-step">
            <div className="briefing-node" aria-hidden="true"></div>
            <div className="briefing-card">
              <div className="b-head">
                <div className="briefing-kicker">
                  <span className="briefing-badge">3 / 10</span>
                  <span className="briefing-badge">PPE</span>
                </div>
                <h2>PPE 檢查：未齊/未戴啱之前唔可以開工</h2>
              </div>
              <div className="briefing-body">
                <ul>
                  <li>逐項檢查：安全帽、護眼、手套、反光衣、安全鞋</li>
                  <li>高處/離地：全身式安全帶 + 合適掛點</li>
                  <li>因應工序：口罩、聽覺保護、防火裝備等</li>
                  <li>任何不符合：即時糾正，未完成前唔可以開工</li>
                </ul>
                <details className="readout">
                  <summary className="briefing-inline">
                    ▶ 展開「照讀句」
                  </summary>
                  <div className="briefing-quote">{`「而家先確認大家 PPE。
今日有份參與工作嘅同事，必須穿著及攜帶所需 PPE 出席 briefing。
我而家逐項檢查，包括安全帽、安全帽內置式護眼罩 / 眼罩、手套、反光衣、安全鞋、安全帶，以及其他因應工序需要嘅 PPE。
如果有任何 PPE 未齊、未佩戴正確，必須即時糾正，未完成前唔可以開工。」`}</div>
                </details>
              </div>
            </div>
          </section>

          {/* Step 4 */}
          <section className="briefing-step">
            <div className="briefing-node" aria-hidden="true"></div>
            <div className="briefing-card">
              <div className="b-head">
                <div className="briefing-kicker">
                  <span className="briefing-badge">4 / 10</span>
                  <span className="briefing-badge">現場鏡頭</span>
                </div>
                <h2>
                  現場環境審視：影到工作位、路線、圍封、通道、撤離
                </h2>
              </div>
              <div className="briefing-body">
                <ul>
                  <li>
                    鏡頭影：工作位置 + 周邊環境（室內/露天、附近工種）
                  </li>
                  <li>講明：物料擺放位、吊機/平台位、工人上落位</li>
                  <li>講明：吊運路線、圍封範圍、通道位置</li>
                  <li>講明：緊急撤離路線/安全通道</li>
                </ul>
                <details className="readout">
                  <summary className="briefing-inline">
                    ▶ 展開「照讀句」
                  </summary>
                  <div className="briefing-quote">{`「而家鏡頭影一影現場工作位置及周邊環境。
呢度係今日工作位置，屬於 ____（室內 / 露天）。
附近環境包括 ____。
呢邊係物料擺放位置，呢邊係吊機位置 / 工作平台位置 / 工人上落位置。
吊運路線會由 ____ 去到 ____。
圍封範圍會設喺 ____。
附近而家有 / 冇其他工種同時工作。
通道位置係 ____。
緊急撤離路線 / 安全通道係 ____。」`}</div>
                </details>
              </div>
            </div>
          </section>

          {/* Step 5 */}
          <section className="briefing-step">
            <div className="briefing-node" aria-hidden="true"></div>
            <div className="briefing-card">
              <div className="b-head">
                <div className="briefing-kicker">
                  <span className="briefing-badge">5 / 10</span>
                  <span className="briefing-badge">DRA</span>
                </div>
                <h2>
                  動態風險評估（DRA）：現場同文件唔同就要加強措施／停工再評估
                </h2>
              </div>
              <div className="briefing-body">
                <ul>
                  <li>地面：平穩？積水/油污？洞口/障礙？</li>
                  <li>
                    吊機：擺位穩固？支腳能完全伸展？吊運範圍有冇障礙？
                  </li>
                  <li>
                    高處：平台穩固？掛點足夠？下方圍封？工具防墮？
                  </li>
                  <li>鑽孔：後方有冇電線/喉管/隱藏設施？</li>
                  <li>
                    交叉作業/通道改變/天氣/設備異常：屬動態風險 →
                    控制唔到就停工
                  </li>
                </ul>
                <details className="readout">
                  <summary className="briefing-inline">
                    ▶ 展開「照讀句」
                  </summary>
                  <div className="briefing-quote">{`「而家我根據現場實際情況做動態風險評估。
首先確認地面係咪平穩，有冇積水、油污、洞口或者障礙物。
如果涉及吊機，要確認吊機擺位穩固，支腳可唔可以完全伸展，吊運範圍有冇障礙物。
如果涉及高處工作，要確認工作平台穩固、安全帶掛點足夠、下方已做圍封。
如果涉及鑽孔，要確認後方有冇電線、喉管或其他隱藏設施。
如果附近有其他工序，要確認有冇交叉作業風險。
如果現場情況同 method statement 或 risk assessment 有唔同，例如通道改變、障礙物增加、掛點位置改變、附近新增其他工作，呢啲都屬於動態風險，必須即場識別並加強控制措施。
如風險未能有效控制，必須停工，重新評估及處理後先可繼續。」`}</div>
                </details>
              </div>
            </div>
          </section>

          {/* Step 6 */}
          <section className="briefing-step">
            <div className="briefing-node" aria-hidden="true"></div>
            <div className="briefing-card">
              <div className="b-head">
                <div className="briefing-kicker">
                  <span className="briefing-badge">6 / 10</span>
                  <span className="briefing-badge">文件 / 證書 / Permit</span>
                </div>
                <h2>
                  文件、證書及許可確認：涉及就一定要「有效 + 已檢查」先做
                </h2>
              </div>
              <div className="briefing-body">
                <ul>
                  <li>
                    吊運：lifting permit、吊具檢查、吊具證書、吊機證書
                  </li>
                  <li>高處：work at height permit</li>
                  <li>熱工：hot work permit、滅火器、睇火安排</li>
                  <li>密閉空間：permit、氣體測試、監護安排</li>
                  <li>任何文件/檢查未完成：不得開始相關工序</li>
                </ul>

                <div
                  className="briefing-branchWrap"
                  role="group"
                  aria-label="Permit decision branches"
                >
                  <div className="briefing-branchTop">
                    <div className="briefing-branchTitle">
                      <span
                        className="briefing-diamond"
                        aria-hidden="true"
                      ></span>
                      <strong>
                        判斷：今日有冇涉及以下 Permit 工序？
                      </strong>
                    </div>
                    <div className="briefing-branchHint">
                      有 → 必須先確認；冇 → 跳過
                    </div>
                  </div>

                  <div className="briefing-branches">
                    <div className="briefing-branchCard">
                      <div className="tagRow">
                        <span className="briefing-tag warn">涉及吊運？</span>
                        <span className="briefing-tag good">
                          有 → 確認文件/證書
                        </span>
                      </div>
                      <ul>
                        <li>lifting permit 是否有效</li>
                        <li>吊具檢查完成（tag/狀況）</li>
                        <li>吊具證書、吊機證書有效</li>
                        <li>圍封/指揮/訊號清晰、路線無障礙</li>
                      </ul>
                    </div>

                    <div className="briefing-branchCard">
                      <div className="tagRow">
                        <span className="briefing-tag warn">
                          涉及高處工作？
                        </span>
                        <span className="briefing-tag good">
                          有 → 確認許可
                        </span>
                      </div>
                      <ul>
                        <li>work at height permit 是否有效</li>
                        <li>工作平台穩固，上落安全</li>
                        <li>掛點足夠、符合要求</li>
                        <li>下方圍封 + 工具防墮</li>
                      </ul>
                    </div>

                    <div className="briefing-branchCard">
                      <div className="tagRow">
                        <span className="briefing-tag warn">涉及熱工？</span>
                        <span className="briefing-tag good">
                          有 → 確認防火
                        </span>
                      </div>
                      <ul>
                        <li>hot work permit 是否有效</li>
                        <li>滅火器到位、狀態良好</li>
                        <li>睇火人安排清晰</li>
                        <li>可燃物清走/遮擋、火花控制</li>
                      </ul>
                    </div>

                    <div className="briefing-branchCard">
                      <div className="briefing-tag warn">涉及密閉空間？</div>
                      <ul>
                        <li>
                          <strong>有 → 必須先：</strong>
                          permit、氣體測試、監護安排
                        </li>
                        <li>出入登記、救援安排、通風照明</li>
                        <li>任何一項未完成：不得入內開工</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <details className="readout">
                  <summary className="briefing-inline">
                    ▶ 展開「照讀句」
                  </summary>
                  <div className="briefing-quote">{`「而家確認相關文件、檢查及許可。
如涉及吊運，要確認 lifting permit 是否有效，吊具檢查有冇完成，吊具證書及吊機證書係咪有效。
如涉及高處工作，要確認 work at height permit 是否有效。
如涉及熱工，要確認 hot work permit、滅火器及睇火安排。
如涉及密閉空間，要確認 permit、氣體測試及監護安排。
所有文件、證書及檢查未完成前，不得開始相關工序。」`}</div>
                </details>
              </div>
            </div>
          </section>

          {/* Step 7 */}
          <section className="briefing-step">
            <div className="briefing-node" aria-hidden="true"></div>
            <div className="briefing-card">
              <div className="b-head">
                <div className="briefing-kicker">
                  <span className="briefing-badge">7 / 10</span>
                  <span className="briefing-badge">逐一提問</span>
                </div>
                <h2>逐一提問工友：每位都要講得出 6 點</h2>
              </div>
              <div className="briefing-body">
                <ul>
                  <li>你今日職責係乜</li>
                  <li>你工作位置喺邊</li>
                  <li>你工作有乜潛在危害</li>
                  <li>你點樣做安全措施</li>
                  <li>你需要咩 PPE</li>
                  <li>如果現場有變，你會點做</li>
                </ul>

                <div
                  className="briefing-branchWrap"
                  aria-label="工友逐一回答 checklist"
                >
                  <div className="briefing-branchTop">
                    <div className="briefing-branchTitle">
                      <span
                        className="briefing-diamond"
                        aria-hidden="true"
                      ></span>
                      <strong>Checklist（拍片可逐個對位）</strong>
                    </div>
                    <div className="briefing-branchHint">
                      每人講完可打勾
                    </div>
                  </div>

                  <div className="briefing-branches">
                    {[
                      '職責',
                      '工作位置',
                      '潛在危害',
                      '安全措施',
                      '所需 PPE',
                      '現場有變點做',
                    ].map((label) => (
                      <div className="briefing-checkItem" key={label}>
                        <p className="q">{label}</p>
                        <div className="briefing-boxes" aria-hidden="true">
                          <div className="briefing-box"></div>
                          <div className="briefing-box"></div>
                          <div className="briefing-box"></div>
                          <div className="briefing-box"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <details className="readout">
                  <summary className="briefing-inline">
                    ▶ 展開「照讀句」
                  </summary>
                  <div className="briefing-quote">{`「而家我會逐個問大家。
每位同事都要清楚講出：

你今日職責係乜
你工作位置喺邊
你工作有乜潛在危害
你點樣做安全措施
你需要咩 PPE
如果現場有變，你會點做」`}</div>
                </details>
              </div>
            </div>
          </section>

          {/* Step 8 */}
          <section className="briefing-step">
            <div className="briefing-node" aria-hidden="true"></div>
            <div className="briefing-card">
              <div className="b-head">
                <div className="briefing-kicker">
                  <span className="briefing-badge">8 / 10</span>
                  <span className="briefing-badge">回答示例</span>
                </div>
                <h2>工友回答示例：用作訓練/對口徑</h2>
              </div>
              <div className="briefing-body">
                <ul>
                  <li>
                    吊運指揮員：講清指揮位置、吊物擺動/撞擊風險、圍封/禁入措施
                  </li>
                  <li>
                    掛鈎工：講吊具檢查、正確掛鈎、起吊即離開危險位
                  </li>
                  <li>
                    高處安裝工：安全帶掛點、工具防墮、下方圍封
                  </li>
                  <li>
                    鑽孔工人：飛屑/粉塵/噪音、避免鑽穿電線喉管、需要時掃描
                  </li>
                </ul>
                <details className="readout">
                  <summary className="briefing-inline">
                    ▶ 展開「照讀句」
                  </summary>
                  <div className="briefing-quote">{`例子 1：吊運指揮員
「我今日職責係吊運指揮，工作位置係吊運範圍外圍安全位置。
主要風險係吊物擺動、撞擊其他人或者物件。
安全措施係保持清晰指揮信號、確保圍封做好、唔畀人進入吊運區、吊物下面唔畀人企。
我需要嘅 PPE 包括安全帽、護眼罩、反光衣、安全鞋同手套。
如果現場有變，例如多咗障礙物或者附近有其他工種，我會即時通知主管，重新評估先再做。」

例子 2：掛鈎工
「我今日負責掛鈎，工作位置係吊機附近物料起吊位置。
主要風險係夾手、吊具鬆脫、被吊物撞到。
安全措施係起吊前檢查吊具、正確掛鈎、吊運時立即離開危險位置。
所需 PPE 係安全帽、眼罩、手套、安全鞋同反光衣。」

例子 3：高處安裝工
「我今日負責平台架安裝，工作位置係平台安裝位置。
主要風險係高處墮下、工具墮下、夾手。
安全措施係佩戴全身式安全帶並掛喺合適掛點、工具做好防墮、下方做好圍封。
所需 PPE 包括安全帽、護眼罩、手套、安全鞋同安全帶。」

例子 4：鑽孔工人
「我今日負責鑽孔固定，工作位置係平台架安裝位旁邊。
主要風險係飛屑、粉塵、噪音、鑽穿後方電線或喉管。
安全措施係鑽孔前確認位置、佩戴眼罩手套口罩，需要時做掃描，並確保工具正常。
PPE 包括安全帽、眼罩、手套、防塵口罩同安全鞋。」`}</div>
                </details>
              </div>
            </div>
          </section>

          {/* Step 9 */}
          <section className="briefing-step">
            <div className="briefing-node" aria-hidden="true"></div>
            <div className="briefing-card">
              <div className="b-head">
                <div className="briefing-kicker">
                  <span className="briefing-badge">9 / 10</span>
                  <span className="briefing-badge">總結</span>
                </div>
                <h2>
                  管理人員總結：再確認「位置/內容/風險/措施」+
                  任何變更要停低通知
                </h2>
              </div>
              <div className="briefing-body">
                <ul>
                  <li>
                    再講一次：今日工作位置、工作內容、主要風險、控制措施
                  </li>
                  <li>
                    未預計情況：通道改變、障礙物增加、掛點變動、交叉作業、天氣/設備異常
                  </li>
                  <li>
                    一律：即時停低 + 通知主管 + 重新評估同意先可改
                  </li>
                </ul>
                <details className="readout">
                  <summary className="briefing-inline">
                    ▶ 展開「照讀句」
                  </summary>
                  <div className="briefing-quote">{`「大家都已經講咗自己今日負責嘅工作、工作位置、潛在危害同安全措施。
而家我再確認一次：
今日工作位置係 ____，工作內容係 ____，主要風險包括 ____，控制措施包括 ____。
現場如有任何未預計情況，包括通道改變、障礙物增加、掛點變動、交叉作業、天氣改變、設備異常等，都要即時停低並通知我。
未經重新評估及同意，不可以自行改變工作方法。」`}</div>
                </details>
              </div>
            </div>
          </section>

          {/* Step 10 */}
          <section className="briefing-step">
            <div className="briefing-node" aria-hidden="true"></div>
            <div className="briefing-card">
              <div className="b-head">
                <div className="briefing-kicker">
                  <span className="briefing-badge">10 / 10</span>
                  <span className="briefing-badge">結尾必講</span>
                </div>
                <h2>
                  結尾必講：再問清楚 + 只可做已 briefing 工作 + 變更要重新做
                </h2>
              </div>
              <div className="briefing-body">
                <ul>
                  <li>
                    再問：大家係咪清楚流程／位置／危害／措施？
                  </li>
                  <li>唔清楚即刻問</li>
                  <li>
                    只可以做 briefing 討論過內容；任何新增/改動 → 重新 DRA +
                    重新 briefing + 拍片記錄
                  </li>
                </ul>
                <details className="readout">
                  <summary className="briefing-inline">
                    ▶ 展開「照讀句」
                  </summary>
                  <div className="briefing-quote">{`「而家我再問一次，大家係咪清楚今日工作流程、工作位置、潛在危害同相關安全措施？」
「如果有任何唔清楚，依家要即時提出。」
「最後提醒大家，今日只可以做頭先 pre-work briefing 討論過嘅工作內容。
如果有任何新增工作、工作位置改動、工作方法改變、設備安排改變，或者現場環境同原先評估唔同，必須先取得我哋同意，再重新做現場動態風險評估，並重新進行 pre-work briefing 及拍片記錄，確認安全後先可以開始相關工作。」`}</div>
                </details>
              </div>
            </div>
          </section>

          <footer className="briefing-footer">
            <div className="briefing-printNote">
              <strong>頂部資料（拍片可先講/或寫喺白板）：</strong>
              <br />
              日期：____ / 時間：____ / 主持：____ / 分判：____ / 位置：____ /
              工序：____ / 室內/露天：____
            </div>
          </footer>
        </main>
      </div>
    </>
  );
}

// Helper component to add/remove body class
function BodyClassManager({ className }) {
  useEffect(() => {
    document.body.classList.add(className);
    return () => {
      document.body.classList.remove(className);
    };
  }, [className]);
  return null;
}
