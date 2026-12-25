import { jsxs as t, jsx as e, Fragment as L } from "react/jsx-runtime";
import { useState as l, useRef as J, useEffect as j, useMemo as se } from "react";
import { Layers3 as ie, PanelRightOpen as re, Bell as le, Search as F, Command as ce, TrendingUp as oe, Clock3 as Q, Star as C, UserRound as V, PanelLeftOpen as de, X as he, SlidersHorizontal as ue, ChevronRight as pe, ChevronDown as me, ArrowUpRight as X, PanelLeftClose as ge, ShieldCheck as ve, Settings2 as ye, PanelRightClose as fe, LayoutDashboard as be, Workflow as ke, FileText as Ce, Database as Ne, Wrench as we } from "lucide-react";
const w = [
  { id: "sales-performance", title: "Sales Performance Dashboard", description: "Revenue, client activity and sales contribution across teams.", category: "Data & Analytics", type: "Dashboard", team: "Sales", owner: "John Smith", status: "Current", reviewDate: "2027-03-12", rating: 4.8, createdBy: "Jane Doe", created: "2026-09-12", updated: "2026-12-19", usage: 984, tags: ["revenue", "clients", "performance", "sales"] },
  { id: "market-data", title: "Market Data Hub", description: "Explore market data sources, vendor usage, entitlements and costs.", category: "Technology", type: "Data Tool", team: "Technology", owner: "Marie Laurent", status: "Current", reviewDate: "2027-02-05", rating: 4.9, createdBy: "Alex Chen", created: "2026-08-20", updated: "2026-12-21", usage: 812, tags: ["market data", "vendors", "cost", "inventory"] },
  { id: "onboarding", title: "Client Onboarding Tracker", description: "Track onboarding progress, blockers, handoffs and ownership.", category: "Operations", type: "Workflow", team: "Operations", owner: "Sarah Martin", status: "Current", reviewDate: "2027-02-15", rating: 4.6, createdBy: "Sarah Martin", created: "2026-10-04", updated: "2026-12-17", usage: 734, tags: ["client", "KYC", "onboarding", "pipeline"] },
  { id: "risk-monitor", title: "Risk Exposure Monitor", description: "Portfolio exposure, risk indicators and daily monitoring views.", category: "Risk", type: "Dashboard", team: "Risk", owner: "David Lee", status: "Current", reviewDate: "2027-04-01", rating: 4.7, createdBy: "David Lee", created: "2026-11-18", updated: "2026-12-20", usage: 691, tags: ["risk", "exposure", "portfolio", "monitor"] },
  { id: "client-targeting", title: "Client Targeting Tool", description: "Identify target clients using activity, coverage and business potential.", category: "Data & Analytics", type: "Data Tool", team: "Sales", owner: "Sarah Martin", status: "Current", reviewDate: "2027-03-20", rating: 4.5, createdBy: "You", created: "2026-11-01", updated: "2026-12-14", usage: 520, tags: ["CRM", "clients", "targeting", "sales"] },
  { id: "trading-analytics", title: "Trading Analytics", description: "Execution quality, trading activity and desk-level analysis.", category: "Trading", type: "Dashboard", team: "Trading", owner: "Alex Chen", status: "Draft", reviewDate: "2027-01-15", rating: 0, createdBy: "You", created: "2026-12-10", updated: "2026-12-23", usage: 83, tags: ["execution", "trading", "analytics"] },
  { id: "sales-report", title: "Legacy Sales Report", description: "Historical sales reporting application and archived metrics.", category: "Data & Analytics", type: "Report", team: "Sales", owner: "John Smith", status: "Archived", reviewDate: "2026-06-01", rating: 3.9, createdBy: "Jane Doe", created: "2025-03-10", updated: "2026-05-01", usage: 120, tags: ["sales", "report", "historical"] },
  { id: "fee-forecast", title: "Fee Revenue Forecast", description: "Forecast fee revenue and compare actuals against expected run rates.", category: "Data & Analytics", type: "Data Tool", team: "Sales", owner: "You", status: "Current", reviewDate: "2027-03-30", rating: 4.4, createdBy: "You", created: "2026-10-22", updated: "2026-12-18", usage: 302, tags: ["fees", "forecast", "revenue"] },
  { id: "capacity-planner", title: "Technology Capacity Planner", description: "Team capacity, demand and delivery planning in one view.", category: "Technology", type: "Tool", team: "Technology", owner: "Marie Laurent", status: "Draft", reviewDate: "2027-01-31", rating: 0, createdBy: "Marie Laurent", created: "2026-12-15", updated: "2026-12-22", usage: 41, tags: ["capacity", "planning", "resources"] }
], G = { Current: "current", Draft: "draft", Archived: "archived" }, M = (u) => u === "Dashboard" ? be : u === "Workflow" ? ke : u === "Report" ? Ce : u === "Data Tool" ? Ne : we, P = (u) => (/* @__PURE__ */ new Date(`${u}T12:00:00`)).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
function Re({ children: u }) {
  const [y, f] = l(""), [m, g] = l(!1), [N, o] = l(!1), [S, d] = l(!1), [i, Z] = l(w[0]), [c, h] = l("all"), [T, B] = l("All categories"), [A, x] = l("All teams"), [D, I] = l("All statuses"), [R, Y] = l("All types"), [z, U] = l(!1), [p, _] = l(["market-data", "risk-monitor"]), [b, ee] = l(["sales-performance", "onboarding", "market-data"]), [E, ae] = l(!1), $ = J(null), O = J(null), v = () => {
    g(!0), o(!1), d(!1), window.setTimeout(() => {
      var a;
      return (a = $.current) == null ? void 0 : a.focus();
    }, 40);
  }, te = () => {
    g(!1), o(!1), d(!1), f("");
  };
  j(() => {
    const a = (n) => {
      var s;
      (n.metaKey || n.ctrlKey) && n.key.toLowerCase() === "k" && (n.preventDefault(), v()), n.key === "Escape" && (m || N || S) && te(), n.key === "/" && !["INPUT", "TEXTAREA"].includes((s = n.target) == null ? void 0 : s.tagName) && (n.preventDefault(), v());
    };
    return window.addEventListener("keydown", a), () => window.removeEventListener("keydown", a);
  }, [m, N, S]), j(() => {
    const a = (n) => {
      m && O.current && !O.current.contains(n.target) && g(!1);
    };
    return document.addEventListener("mousedown", a), () => document.removeEventListener("mousedown", a);
  }, [m]);
  const k = se(() => {
    const a = y.trim().toLowerCase();
    let n = w.filter((s) => {
      const r = [s.title, s.description, s.category, s.type, s.team, s.owner, s.createdBy, ...s.tags].join(" ").toLowerCase();
      return (!a || r.includes(a)) && (T === "All categories" || s.category === T) && (A === "All teams" || s.team === A) && (D === "All statuses" || s.status === D) && (R === "All types" || s.type === R);
    });
    return c === "popular" && (n = n.filter((s) => s.status === "Current").sort((s, r) => r.usage - s.usage)), c === "recent" && (n = n.filter((s) => b.includes(s.id)).sort((s, r) => b.indexOf(s.id) - b.indexOf(r.id))), c === "favorites" && (n = n.filter((s) => p.includes(s.id))), c === "created" && (n = n.filter((s) => s.createdBy === "You")), c === "owned" && (n = n.filter((s) => s.owner === "You")), c === "new" && (n = [...n].sort((s, r) => r.created.localeCompare(s.created))), c === "all" && !a && (n = [...n].sort((s, r) => r.usage - s.usage)), n;
  }, [y, T, A, D, R, c, b, p]), q = (a) => {
    const n = a.url;
    n && (window.location.href = n), Z(a), ee((s) => [a.id, ...s.filter((r) => r !== a.id)].slice(0, 8)), g(!1), o(!1), d(!1), f("");
  }, H = (a) => _((n) => n.includes(a) ? n.filter((s) => s !== a) : [...n, a]), K = () => {
    B("All categories"), x("All teams"), I("All statuses"), Y("All types");
  }, W = [
    { key: "popular", label: "Popular", icon: oe },
    { key: "recent", label: "Recent", icon: Q },
    { key: "favorites", label: "Favorites", icon: C },
    { key: "created", label: "Created by me", icon: V }
  ], ne = { all: "Discover", popular: "Popular artifacts", recent: "Recently viewed", favorites: "Your favorites", created: "Created by me", owned: "Owned by me", new: "Recently added" }[c];
  return /* @__PURE__ */ t("div", { className: "app-shell", children: [
    /* @__PURE__ */ e("div", { className: "ambient ambient-one" }),
    /* @__PURE__ */ e("div", { className: "ambient ambient-two" }),
    /* @__PURE__ */ t("header", { className: "top-context", children: [
      /* @__PURE__ */ t("div", { className: "brand", children: [
        /* @__PURE__ */ e("div", { className: "brand-mark", children: /* @__PURE__ */ e(ie, { size: 17 }) }),
        /* @__PURE__ */ e("span", { children: "ARTIFACT HUB" }),
        /* @__PURE__ */ e("span", { className: "brand-divider" }),
        /* @__PURE__ */ e("span", { className: "brand-sub", children: "UNIVERSAL DISCOVERY" })
      ] }),
      /* @__PURE__ */ t("div", { className: "top-actions", children: [
        /* @__PURE__ */ e("button", { className: "icon-button", "aria-label": "Details", onClick: () => d(!0), children: /* @__PURE__ */ e(re, { size: 17 }) }),
        /* @__PURE__ */ t("span", { className: "connection", children: [
          /* @__PURE__ */ e("i", {}),
          " Registry connected"
        ] }),
        /* @__PURE__ */ e("button", { className: "icon-button", "aria-label": "Notifications", children: /* @__PURE__ */ e(le, { size: 17 }) }),
        /* @__PURE__ */ e("div", { className: "avatar", children: "RM" })
      ] })
    ] }),
    /* @__PURE__ */ t("div", { className: "dock-wrap", ref: O, children: [
      /* @__PURE__ */ t("div", { className: `search-dock ${m ? "dock-active" : ""}`, children: [
        /* @__PURE__ */ t("button", { className: "dock-search", onClick: v, children: [
          /* @__PURE__ */ e(F, { size: 19 }),
          /* @__PURE__ */ e("span", { children: "Find an artifact, team, owner or topic..." }),
          /* @__PURE__ */ t("kbd", { children: [
            /* @__PURE__ */ e(ce, { size: 11 }),
            " K"
          ] })
        ] }),
        /* @__PURE__ */ e("div", { className: "dock-divider" }),
        W.map((a) => /* @__PURE__ */ e("button", { className: `dock-icon ${c === a.key && !m ? "selected" : ""}`, title: a.label, "aria-label": a.label, onClick: () => {
          h(a.key), g(!0), o(!1), d(!1), f("");
        }, children: /* @__PURE__ */ e(a.icon, { size: 17 }) }, a.key)),
        /* @__PURE__ */ e("div", { className: "dock-divider" }),
        /* @__PURE__ */ e("button", { className: `dock-icon ${N ? "selected" : ""}`, title: "My workspace", "aria-label": "My workspace", onClick: () => {
          o(!N), g(!1), d(!1);
        }, children: /* @__PURE__ */ e(de, { size: 17 }) })
      ] }),
      m && /* @__PURE__ */ t("section", { className: "discovery-panel glass-panel", children: [
        /* @__PURE__ */ t("div", { className: "panel-search-row", children: [
          /* @__PURE__ */ e(F, { size: 19 }),
          /* @__PURE__ */ e("input", { ref: $, value: y, onChange: (a) => {
            f(a.target.value), h("all");
          }, placeholder: "Search by name, purpose, team, owner, tag..." }),
          /* @__PURE__ */ e("kbd", { children: "ESC" }),
          /* @__PURE__ */ e("button", { className: "tiny-icon", onClick: () => g(!1), "aria-label": "Close search", children: /* @__PURE__ */ e(he, { size: 16 }) })
        ] }),
        /* @__PURE__ */ t("div", { className: "panel-toolbar", children: [
          /* @__PURE__ */ e("div", { className: "eyebrow", children: y ? "SEARCH RESULTS" : ne.toUpperCase() }),
          /* @__PURE__ */ t("div", { className: "toolbar-actions", children: [
            /* @__PURE__ */ t("span", { children: [
              k.length,
              " artifacts"
            ] }),
            /* @__PURE__ */ t("button", { className: `filter-toggle ${z ? "active" : ""}`, onClick: () => U(!z), children: [
              /* @__PURE__ */ e(ue, { size: 14 }),
              " Filters"
            ] })
          ] })
        ] }),
        z && /* @__PURE__ */ t("div", { className: "filter-row", children: [
          /* @__PURE__ */ t("select", { value: T, onChange: (a) => B(a.target.value), children: [
            /* @__PURE__ */ e("option", { children: "All categories" }),
            ["Data & Analytics", "Technology", "Operations", "Risk", "Trading"].map((a) => /* @__PURE__ */ e("option", { children: a }, a))
          ] }),
          /* @__PURE__ */ t("select", { value: A, onChange: (a) => x(a.target.value), children: [
            /* @__PURE__ */ e("option", { children: "All teams" }),
            ["Sales", "Technology", "Operations", "Risk", "Trading"].map((a) => /* @__PURE__ */ e("option", { children: a }, a))
          ] }),
          /* @__PURE__ */ t("select", { value: R, onChange: (a) => Y(a.target.value), children: [
            /* @__PURE__ */ e("option", { children: "All types" }),
            ["Dashboard", "Data Tool", "Workflow", "Report", "Tool"].map((a) => /* @__PURE__ */ e("option", { children: a }, a))
          ] }),
          /* @__PURE__ */ t("select", { value: D, onChange: (a) => I(a.target.value), children: [
            /* @__PURE__ */ e("option", { children: "All statuses" }),
            ["Current", "Draft", "Archived"].map((a) => /* @__PURE__ */ e("option", { children: a }, a))
          ] }),
          /* @__PURE__ */ e("button", { className: "clear-filters", onClick: K, children: "Clear" })
        ] }),
        !y && c === "all" && /* @__PURE__ */ e("div", { className: "quick-categories", children: W.map((a) => /* @__PURE__ */ t("button", { className: "quick-chip", onClick: () => h(a.key), children: [
          /* @__PURE__ */ e(a.icon, { size: 14 }),
          a.label,
          /* @__PURE__ */ e(pe, { size: 13 })
        ] }, a.key)) }),
        /* @__PURE__ */ t("div", { className: "results-heading", children: [
          /* @__PURE__ */ e("span", { children: y ? "BEST MATCHES" : c === "all" ? "TOP ARTIFACTS" : "ARTIFACTS" }),
          /* @__PURE__ */ e("span", { children: "ENTER TO OPEN" })
        ] }),
        /* @__PURE__ */ t("div", { className: "result-list", children: [
          k.slice(0, E ? k.length : 6).map((a, n) => {
            const s = M(a.type);
            return /* @__PURE__ */ t("button", { className: `result-row ${i.id === a.id ? "current-result" : ""}`, onClick: () => q(a), children: [
              /* @__PURE__ */ e("div", { className: "result-icon", children: /* @__PURE__ */ e(s, { size: 17 }) }),
              /* @__PURE__ */ t("div", { className: "result-main", children: [
                /* @__PURE__ */ t("div", { className: "result-title", children: [
                  a.title,
                  n === 0 && c === "popular" && /* @__PURE__ */ e("span", { className: "mini-label", children: "TOP USED" })
                ] }),
                /* @__PURE__ */ e("div", { className: "result-description", children: a.description }),
                /* @__PURE__ */ t("div", { className: "result-meta", children: [
                  /* @__PURE__ */ e("span", { children: a.team }),
                  /* @__PURE__ */ e("b", { children: "·" }),
                  /* @__PURE__ */ e("span", { children: a.type }),
                  /* @__PURE__ */ e("b", { children: "·" }),
                  /* @__PURE__ */ e("span", { children: a.owner })
                ] })
              ] }),
              /* @__PURE__ */ t("div", { className: "result-trailing", children: [
                /* @__PURE__ */ e("span", { className: `status-pill ${G[a.status]}`, children: a.status }),
                /* @__PURE__ */ e("span", { className: "rating", children: a.rating > 0 ? /* @__PURE__ */ t(L, { children: [
                  /* @__PURE__ */ e(C, { size: 12, fill: "currentColor" }),
                  a.rating.toFixed(1)
                ] }) : "—" }),
                /* @__PURE__ */ e("button", { className: `favorite-action ${p.includes(a.id) ? "is-favorite" : ""}`, onClick: (r) => {
                  r.stopPropagation(), H(a.id);
                }, "aria-label": "Toggle favorite", children: /* @__PURE__ */ e(C, { size: 16, fill: p.includes(a.id) ? "currentColor" : "none" }) })
              ] })
            ] }, a.id);
          }),
          k.length === 0 && /* @__PURE__ */ t("div", { className: "empty-state", children: [
            /* @__PURE__ */ e(F, { size: 25 }),
            /* @__PURE__ */ e("strong", { children: "No matching artifacts" }),
            /* @__PURE__ */ e("span", { children: "Try another search term or remove a filter." }),
            /* @__PURE__ */ e("button", { onClick: () => {
              f(""), K(), h("all");
            }, children: "Clear search and filters" })
          ] })
        ] }),
        k.length > 6 && /* @__PURE__ */ t("button", { className: "show-more", onClick: () => ae(!E), children: [
          E ? "Show fewer" : "Show all " + k.length + " results",
          " ",
          /* @__PURE__ */ e(me, { size: 14 })
        ] }),
        /* @__PURE__ */ t("div", { className: "panel-footer", children: [
          /* @__PURE__ */ t("span", { children: [
            /* @__PURE__ */ e("kbd", { children: "↑" }),
            /* @__PURE__ */ e("kbd", { children: "↓" }),
            " Navigate"
          ] }),
          /* @__PURE__ */ t("span", { children: [
            /* @__PURE__ */ e("kbd", { children: "↵" }),
            " Open artifact"
          ] }),
          /* @__PURE__ */ t("span", { children: [
            /* @__PURE__ */ e("kbd", { children: "ESC" }),
            " Close"
          ] }),
          /* @__PURE__ */ t("button", { onClick: () => {
            h("all"), f(""), U(!0);
          }, children: [
            "Advanced discovery ",
            /* @__PURE__ */ e(X, { size: 13 })
          ] })
        ] })
      ] })
    ] }),
    N && /* @__PURE__ */ t(L, { children: [
      /* @__PURE__ */ e("button", { className: "surface-scrim", onClick: () => o(!1), "aria-label": "Close workspace" }),
      /* @__PURE__ */ t("aside", { className: "workspace-pane glass-panel", children: [
        /* @__PURE__ */ t("div", { className: "pane-heading", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("div", { className: "eyebrow", children: "PERSONAL SPACE" }),
            /* @__PURE__ */ e("h2", { children: "My Workspace" })
          ] }),
          /* @__PURE__ */ e("button", { className: "tiny-icon", onClick: () => o(!1), children: /* @__PURE__ */ e(ge, { size: 17 }) })
        ] }),
        /* @__PURE__ */ t("div", { className: "workspace-profile", children: [
          /* @__PURE__ */ e("div", { className: "avatar large", children: "RM" }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("strong", { children: "Roman Medioni" }),
            /* @__PURE__ */ e("span", { children: "Technology · Member" })
          ] }),
          /* @__PURE__ */ e("span", { className: "profile-menu", children: "•••" })
        ] }),
        /* @__PURE__ */ e("div", { className: "pane-section-label", children: "LIBRARY" }),
        /* @__PURE__ */ t("nav", { className: "workspace-nav", children: [
          /* @__PURE__ */ t("button", { onClick: () => {
            h("recent"), o(!1), v();
          }, children: [
            /* @__PURE__ */ e(Q, { size: 17 }),
            " Recently viewed ",
            /* @__PURE__ */ e("span", { children: b.length })
          ] }),
          /* @__PURE__ */ t("button", { onClick: () => {
            h("favorites"), o(!1), v();
          }, children: [
            /* @__PURE__ */ e(C, { size: 17 }),
            " Favorites ",
            /* @__PURE__ */ e("span", { children: p.length })
          ] }),
          /* @__PURE__ */ t("button", { onClick: () => {
            h("created"), o(!1), v();
          }, children: [
            /* @__PURE__ */ e(V, { size: 17 }),
            " Created by me ",
            /* @__PURE__ */ e("span", { children: w.filter((a) => a.createdBy === "You").length })
          ] }),
          /* @__PURE__ */ t("button", { onClick: () => {
            h("owned"), o(!1), v();
          }, children: [
            /* @__PURE__ */ e(ve, { size: 17 }),
            " Owned by me ",
            /* @__PURE__ */ e("span", { children: w.filter((a) => a.owner === "You").length })
          ] })
        ] }),
        /* @__PURE__ */ e("div", { className: "pane-section-label spaced", children: "YOUR RECENT ARTIFACTS" }),
        /* @__PURE__ */ e("div", { className: "recent-list", children: b.slice(0, 5).map((a) => {
          const n = w.find((r) => r.id === a);
          if (!n) return null;
          const s = M(n.type);
          return /* @__PURE__ */ t("button", { onClick: () => q(n), children: [
            /* @__PURE__ */ e(s, { size: 15 }),
            /* @__PURE__ */ e("span", { children: n.title })
          ] }, a);
        }) }),
        /* @__PURE__ */ t("div", { className: "pane-bottom", children: [
          /* @__PURE__ */ t("button", { children: [
            /* @__PURE__ */ e(ye, { size: 16 }),
            " Preferences"
          ] }),
          /* @__PURE__ */ e("span", { children: "Artifact Hub · Prototype" })
        ] })
      ] })
    ] }),
    S && /* @__PURE__ */ t(L, { children: [
      /* @__PURE__ */ e("button", { className: "surface-scrim", onClick: () => d(!1), "aria-label": "Close inspector" }),
      /* @__PURE__ */ t("aside", { className: "inspector-pane glass-panel", children: [
        /* @__PURE__ */ t("div", { className: "pane-heading", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("div", { className: "eyebrow", children: "ARTIFACT INSPECTOR" }),
            /* @__PURE__ */ e("h2", { children: "Details" })
          ] }),
          /* @__PURE__ */ e("button", { className: "tiny-icon", onClick: () => d(!1), children: /* @__PURE__ */ e(fe, { size: 17 }) })
        ] }),
        /* @__PURE__ */ t("div", { className: "inspector-hero", children: [
          /* @__PURE__ */ e("div", { className: "result-icon big", children: (() => {
            const a = M(i.type);
            return /* @__PURE__ */ e(a, { size: 23 });
          })() }),
          /* @__PURE__ */ e("span", { className: `status-pill ${G[i.status]}`, children: i.status }),
          /* @__PURE__ */ e("h3", { children: i.title }),
          /* @__PURE__ */ e("p", { children: i.description })
        ] }),
        /* @__PURE__ */ t("div", { className: "inspector-rating", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("strong", { children: i.rating ? i.rating.toFixed(1) : "—" }),
            /* @__PURE__ */ e("span", { children: "Community rating" })
          ] }),
          /* @__PURE__ */ e("div", { className: "stars", children: [1, 2, 3, 4, 5].map((a) => /* @__PURE__ */ e(C, { size: 15, fill: a <= Math.round(i.rating) ? "currentColor" : "none" }, a)) })
        ] }),
        /* @__PURE__ */ e("div", { className: "detail-grid", children: [["Category", i.category], ["Type", i.type], ["Team", i.team], ["Owner", i.owner], ["Created by", i.createdBy], ["Created", P(i.created)], ["Last updated", P(i.updated)], ["Next review", P(i.reviewDate)]].map(([a, n]) => /* @__PURE__ */ t("div", { className: "detail-cell", children: [
          /* @__PURE__ */ e("span", { children: a }),
          /* @__PURE__ */ e("strong", { children: n })
        ] }, a)) }),
        /* @__PURE__ */ t("div", { className: "inspector-actions", children: [
          /* @__PURE__ */ t("button", { className: "primary-button", onClick: () => d(!1), children: [
            "Open artifact ",
            /* @__PURE__ */ e(X, { size: 15 })
          ] }),
          /* @__PURE__ */ t("button", { className: `secondary-button ${p.includes(i.id) ? "saved" : ""}`, onClick: () => H(i.id), children: [
            /* @__PURE__ */ e(C, { size: 15, fill: p.includes(i.id) ? "currentColor" : "none" }),
            p.includes(i.id) ? "Saved to favorites" : "Add to favorites"
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ e("main", { children: u }),
    /* @__PURE__ */ t("div", { className: "bottom-hint", children: [
      /* @__PURE__ */ e("span", { children: "Tip" }),
      " Press ",
      /* @__PURE__ */ e("kbd", { children: "⌘ K" }),
      " to search from anywhere"
    ] })
  ] });
}
export {
  Re as AppShell
};
