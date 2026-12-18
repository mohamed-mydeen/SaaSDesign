import { useState, useRef, useEffect } from "react";

import { MotionConfig, motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  Play,
  Menu,
  X,
  Check,
  Clock3,
  WifiOff,
  BadgePercent,
  ChefHat,
  ScanLine,
  Smartphone,
  ReceiptText,
  Mic,
  Plus,
  Layers,
  ChartColumn,
  MonitorSmartphone,
  Search,
  UtensilsCrossed,
  LayoutGrid,
  ShoppingBag,
  ClipboardList,
  SlidersHorizontal,
  MoreVertical,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import "@fontsource-variable/dm-sans/index.css";
import "@fontsource-variable/plus-jakarta-sans/index.css";
import "./style.css";
import "./company.css";

const EASE = [0.22, 1, 0.36, 1] as const;
const VIEWPORT = { once: true, amount: 0.16 } as const;

const steps = [
  [
    "Scan the table QR",
    "Guests open a menu linked to their table in their browser. No account or app download required.",
  ],
  [
    "Customize & order",
    "Guests check availability, choose extras and send their order straight to the kitchen.",
  ],
  [
    "Cook with live tickets",
    "Chefs see new tickets instantly and update their status by touch or voice.",
  ],
  [
    "Serve & settle",
    "Settle one table or combine several. Accept UPI or card payments and download a GST invoice.",
  ],
];
const features = [
  [
    "Instant mobile QR menu",
    "Update stock as dishes sell out. Guests can filter vegetarian and non-vegetarian dishes, pick extras and track their order.",
  ],
  [
    "Real-time kitchen display",
    "Replace handwritten slips with live tickets. Move orders from pending to ready with voice commands in English, Tamil or Tanglish.",
  ],
  [
    "One bill across tables",
    "Split or merge table bills, calculate GST and collect payments through Razorpay UPI or card.",
  ],
  [
    "Offline-ready service",
    "Install the PWA on a phone, tablet or laptop. During a Wi-Fi drop, it retries the connection every 2.5 seconds.",
  ],
  [
    "Multi-outlet control",
    "Manage branches and staff permissions from a super admin console while keeping each restaurant’s data separate.",
  ],
  [
    "Live analytics & reports",
    "Track sales, compare outlet performance and spot your most popular dishes during service.",
  ],
];
const faq = [
  [
    "Do I need special POS hardware?",
    "No. Use an existing phone, tablet or laptop with a modern browser. Guests use their phone camera.",
  ],
  [
    "Is there really zero order commission?",
    "Yes. BuffetQR charges a subscription and takes 0% of each order. Payment gateway fees may still apply.",
  ],
  [
    "What happens if Wi-Fi drops?",
    "The installed app keeps cached screens available and retries every 2.5 seconds. Check that tickets and payments have synced when connectivity returns.",
  ],
  [
    "How can I get started in 15 minutes?",
    "Have your menu and table list ready. Create your outlet, add dishes and prices, generate a QR for each table and test an order. Larger menus may take longer.",
  ],
];
const logo = (
  <a className="logo" href="#top">
    <img src="/mark.svg" width="34" alt="" />
    BuffetQR
  </a>
);
function Booking({ quick = false }: { quick?: boolean }) {
  const [state, set] = useState("");
  return state === "saved" ? (
    <p role="status">Thanks! We’ve received your demo request.</p>
  ) : (
    <form
      className={quick ? "quick" : ""}
      onSubmit={async (e) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(e.currentTarget));
        set("sending");
        try {
          const r = await fetch("/api/demo", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
            signal: AbortSignal.timeout(12000),
          });
          set(
            r.ok && (await r.json()).saved
              ? "saved"
              : r.status === 400
                ? "Check your contact details."
                : "Could not save your request. Please try again later.",
          );
        } catch {
          set("Connection failed. Please retry.");
        }
      }}
    >
      {!quick && (
        <>
          {["Name", "Restaurant name"].map((s, i) => (
            <label key={s}>
              {s}
              <input
                required
                name={i ? "restaurant" : "name"}
                pattern=".*\S.*"
                maxLength={100}
              />
            </label>
          ))}
        </>
      )}
      <label>
        {!quick && "Phone / WhatsApp"}
        <input
          name="contact"
          aria-label={quick ? "Work email or WhatsApp" : "Phone or WhatsApp"}
          type={quick ? "text" : "tel"}
          required
          maxLength={120}
          placeholder={
            quick ? "Enter work email or WhatsApp" : "+91 98765 43210"
          }
          pattern={
            quick
              ? String.raw`[^\s@]+@[^\s@]+\.[^\s@]+|\+?(?: *[0-9]){8,15}`
              : String.raw`\+?(?: *[0-9]){8,15}`
          }
        />
      </label>
      <button className="btn" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Book Demo"}{" "}
        <ArrowRight size={17} />
      </button>
      {state && state !== "sending" && <small role="alert">{state}</small>}
    </form>
  );
}
function Preview() {
  const [url, setUrl] = useState("");
  useEffect(() => {
    setUrl(location.origin + "/demo/?table=08#try");
    if (new URLSearchParams(location.search).get("table") === "08") {
      go(1);
      requestAnimationFrame(() =>
        document
          .querySelector(".canvas")
          ?.scrollIntoView({ behavior: "instant" }),
      );
    }
  }, []);

  const [step, go] = useState(0),
    [extra, add] = useState(false),
    [status, update] = useState(0),
    [merge, join] = useState(false),
    [paid, pay] = useState(false);
  const sum = 349 + (extra ? 50 : 0) + (merge ? 250 : 0);
  const bill =
    "Table 08   ₹" +
    (349 + (extra ? 50 : 0)) +
    (merge ? "\nTable 09   ₹250" : "") +
    "\nGST (5%)   ₹" +
    (sum * 0.05).toFixed(2) +
    "\nTotal   ₹" +
    (sum * 1.05).toFixed(2);
  const stage = ["Pending", "Preparing", "Ready"][status];
  return (
    <div id="try" className="workflow">
      <div>
        {steps.map(([title, desc], i) => (
          <button
            className="step"
            key={title}
            aria-pressed={step === i}
            onClick={() => {
              go(i);
              if (matchMedia("(max-width:767px)").matches)
                requestAnimationFrame(() =>
                  document
                    .querySelector(".canvas")
                    ?.scrollIntoView({ block: "nearest" }),
                );
            }}
          >
            <b>0{i + 1}</b>
            <span>
              {title}
              <AnimatePresence initial={false}>
                {step === i && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.28, ease: EASE }}
                    style={{ overflow: "hidden" }}
                  >
                    {desc}
                  </motion.p>
                )}
              </AnimatePresence>
            </span>
          </button>
        ))}
      </div>
      <div className="canvas">
        <div className="panel">
          <div className="tabs">
            {["QR Menu", "Kitchen", "Billing"].map((s, i) => (
              <button
                key={s}
                aria-pressed={Math.max(0, step - 1) === i}
                onClick={() => go(i + 1)}
              >
                {s}
              </button>
            ))}
          </div>
          <div className="inside" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 10, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.985 }}
                transition={{ duration: 0.26, ease: EASE }}
                className="contents-anim"
              >
                <strong>
                  {
                    [
                      "Table 08",
                      "The Olive Kitchen",
                      "Kitchen display",
                      "Cashier",
                    ][step]
                  }
                </strong>
                {step === 0 ? (
                  <div className="grid justify-items-center gap-4">
                    {url ? (
                      <QRCodeSVG value={url} size={136} />
                    ) : (
                      <div style={{ height: 136 }} />
                    )}
                    <span>Scan to try on your phone</span>
                    <button onClick={() => go(1)}>Open menu →</button>
                  </div>
                ) : step === 1 ? (
                  <>
                    <span>Table 08 · In stock</span>
                    <b>Chicken Bowl · ₹349</b>
                    <label>
                      <input
                        type="checkbox"
                        checked={extra}
                        disabled={paid}
                        onChange={() => add(!extra)}
                      />{" "}
                      Extra chicken + ₹50
                    </label>
                    <small>Order status · {paid ? "Paid" : stage}</small>
                    <button
                      onClick={() => {
                        update(0);
                        pay(false);
                        join(false);
                        go(2);
                      }}
                    >
                      Place sample order · ₹{extra ? 399 : 349}
                    </button>
                  </>
                ) : step === 2 ? (
                  <>
                    <small className="flex gap-2">
                      <Mic size={16} /> English · Tamil · Tanglish
                    </small>
                    <b>Table 08 · {stage}</b>
                    <span>
                      1 × Chicken Bowl {extra ? " + extra chicken" : ""}
                    </span>
                    <span>Table 09 · Preparing · 1 × Pasta</span>
                    <button
                      onClick={() => (status < 2 ? update(status + 1) : go(3))}
                    >
                      {["Start preparing", "Mark ready", "Open bill"][status]}
                    </button>
                  </>
                ) : (
                  <>
                    <label>
                      <input
                        type="checkbox"
                        disabled={paid}
                        checked={merge}
                        onChange={() => join(!merge)}
                      />{" "}
                      Combine with Table 09
                    </label>
                    <pre>{bill}</pre>
                    {paid ? (
                      <a
                        download="sample-invoice.txt"
                        href={
                          "data:text/plain;charset=utf-8," +
                          encodeURIComponent(
                            "BuffetQR sample invoice · Paid via UPI\n" + bill,
                          )
                        }
                      >
                        Paid · Download sample invoice ↓
                      </a>
                    ) : (
                      <button onClick={() => pay(true)}>
                        Simulate Razorpay UPI
                      </button>
                    )}
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
export const pages: Record<string, string[]> = {
  "": [
    "Home",
    "BuffetQR — Restaurant ordering, KDS and billing",
    "Take direct QR orders, manage kitchen tickets and settle tables without order commissions.",
  ],
  product: [
    "Product",
    "One order, from table to till",
    "Explore the tools your guests, kitchen team and cashiers use during a shift.",
  ],
  demo: [
    "Demo",
    "Run a sample service",
    "Try each role at Table 08. All orders and payments here are simulated.",
  ],
  pricing: [
    "Pricing",
    "Zero commission on every plan",
    "Choose a monthly subscription or save 20% with annual billing.",
  ],
  company: [
    "Company",
    "More time for hospitality",
    "BuffetQR builds software for the people taking orders, preparing food and serving guests.",
  ],
  faqs: [
    "FAQs",
    "Questions about BuffetQR",
    "Find out what you need to get started and how the platform works during service.",
  ],
  contact: [
    "Contact",
    "Book a free demo",
    "Tell us about your restaurant and we’ll plan a walkthrough for your team.",
  ],
};
function Story() {
  return (
    <motion.section
      className="wrap split story"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.6, ease: EASE }}
    >
      <img
        src="/kitchen.webp"
        loading="lazy"
        alt="Restaurant team coordinating service"
      />
      <div>
        <small>Our company</small>
        <h2>Built around the people behind every plate.</h2>
        <p>
          We work with 20+ restaurant clients to make direct ordering easier for
          guests and keep the kitchen and counter in sync.
        </p>
        <a className="more" href="#company">
          About BuffetQR <ArrowRight />
        </a>
      </div>
    </motion.section>
  );
}

function Showcase() {
  const [tab, select] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => {
      select((t) => (t + 1) % 4);
    }, 1500);
    return () => window.clearInterval(id);
  }, [tab]);
  return (
    <motion.section
      className="soft suite"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.6, ease: EASE }}
    >
      <div className="wrap">
        <h2>One platform for the whole team</h2>
        <div className="switch">
          {["QR ordering", "Kitchen display", "Billing", "Analytics"].map(
            (t, i) => (
              <button
                key={t}
                aria-pressed={i === tab}
                onClick={() => select(i)}
              >
                {t}
              </button>
            ),
          )}
        </div>
        <div className="split showcase">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              <small>0{tab + 1} / 04</small>
              <h3>
                {
                  [
                    "Give guests control of their order.",
                    "Keep every ticket in sight.",
                    "Bring two tables onto one bill.",
                    "Know what’s selling.",
                  ][tab]
                }
              </h3>
              <p>{features[[0, 1, 2, 5][tab]][1]}</p>
              <a href="#demo" className="more">
                Try the demo <ArrowRight />
              </a>
            </motion.div>
          </AnimatePresence>
          <div className="desk">
            <div className="screen">
              <div className="flex gap-2 items-center border-b border-gray-200 pb-4">
                <img width="22" src="/mark.svg" alt="" />
                <b>BuffetQR</b>
                <small className="ml-auto">Sample data</small>
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={tab}
                  initial={{ opacity: 0, y: 12, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.985 }}
                  transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                >
                <h4>
                  {
                    [
                      "Table 08 · Menu",
                      "Kitchen display",
                      "Table 08 + 09",
                      "Sales by day",
                    ][tab]
                  }
                </h4>
                {tab === 1 ? (
                  <div className="tickets">
                    {["Pending", "Preparing", "Ready"].map((v, i) => (
                      <div key={v}>
                        <strong>{v}</strong>
                        <b>Table 0{8 - i}</b>
                        <span>
                          {["Chicken Bowl", "Pasta", "Masala dosa"][i]}
                        </span>
                        <span>
                          {["Iced tea", "Lime soda", "Filter coffee"][i]}
                        </span>
                        <em>0{i * 2 + 1}:24</em>
                      </div>
                    ))}
                  </div>
                ) : tab === 3 ? (
                  <div className="chart">
                    {[42, 55, 36, 51, 74, 95, 86].map((v, i) => (
                      <div key={i}>
                        <b style={{ height: v + "%" }} />
                        {"MTWTFSS"[i]}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div>
                    {(tab === 0
                      ? ["Chicken Bowl", "Pasta", "Masala dosa", "Iced tea"]
                      : ["Table 08", "Table 09", "GST (5%)", "Total"]
                    ).map((t, i) => (
                      <div className="row" key={t}>
                        {t}
                        <b>
                          ₹
                          {
                            (tab === 0
                              ? [349, 250, 130, 90]
                              : [349, 250, "29.95", "628.95"])[i]
                          }
                        </b>
                      </div>
                    ))}
                  </div>
                )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
function Calculator() {
  const [sales, set] = useState(150000),
    [fee, rate] = useState(12);
  return (
    <motion.section
      className="soft"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.6, ease: EASE }}
    >
      <div className="wrap split">
        <div>
          <h2>What does commission cost you?</h2>
          <p>
            Estimate your current monthly order fees before subscription costs
            or payment processing.
          </p>
        </div>
        <div className="calc">
          <label>
            Monthly order value · ₹{sales.toLocaleString("en-IN")}
            <input
              type="range"
              min="10000"
              max="1000000"
              step="5000"
              value={sales}
              onChange={(e) => set(+e.target.value)}
            />
          </label>
          <label>
            Current commission · {fee}%
            <input
              type="range"
              min="0"
              max="30"
              value={fee}
              onChange={(e) => rate(+e.target.value)}
            />
          </label>
          <output>
            ₹{((sales * fee) / 100).toLocaleString("en-IN")} / month
          </output>
          <p>BuffetQR order commission · ₹0</p>
        </div>
      </div>
    </motion.section>
  );
}

const heroMenu = [
  {
    name: "Peri peri chicken Mandi",
    price: 899,
    time: "15 min",
    veg: false,
    cat: "Mandhi",
    desc: "Flavourfull delicious taste and Enjoy Your Food",
    img: "/food-mandi.jpg",
  },
  {
    name: "Royal Dum Chicken Biryani",
    price: 320,
    time: "15 min",
    veg: false,
    cat: "Biryani & Rice",
    desc: "Slow-cooked aromatic basmati rice layered with tender marinated spiced...",
    img: "/food-biryani.jpg",
  },
  {
    name: "Amritsari Paneer Tikka",
    price: 260,
    time: "15 min",
    veg: true,
    cat: "Starters",
    desc: "Cubes of fresh cottage cheese marinated in hung curd and carom seeds...",
    img: "/food-paneer.jpg",
  },
];

function PhoneMockup() {
  const [cat, setCat] = useState("All");
  const [diet, setDiet] = useState("All");
  const [cart, setCart] = useState(0);
  const items = heroMenu.filter(
    (m) =>
      (cat === "All" || m.cat === cat) &&
      (diet === "All" || (diet === "Veg" ? m.veg : !m.veg)),
  );
  return (
    <div className="phone-ui" aria-label="BuffetQR mobile ordering preview">
      <div className="phone-top">
        <div className="phone-brand">
          <span className="phone-logo">GRILL</span>
          <div>
            <b>ABC Restaurant</b>
            <small>Main Branch - Tirunelveli</small>
          </div>
        </div>
        <div className="phone-meta">
          <MoreVertical size={13} />
          <span className="phone-table">Table T01</span>
        </div>
      </div>
      <div className="phone-search">
        <Search size={12} />
        <span>Search for &ldquo;Amritsari Paneer Tikka&rdquo;</span>
      </div>
      <div className="phone-cats">
        {["All", "Mandhi", "Biryani & Rice", "Starters"].map((c) => (
          <button
            key={c}
            type="button"
            className={cat === c ? "active" : ""}
            onClick={() => setCat(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="phone-diet">
        {["All", "Veg", "Non-Veg"].map((d) => (
          <button
            key={d}
            type="button"
            className={diet === d ? "active" : ""}
            onClick={() => setDiet(d)}
          >
            {d}
          </button>
        ))}
      </div>
      <div className="phone-list">
        {items.map((m) => (
          <div className="phone-card" key={m.name}>
            <div className="phone-card-info">
              <span className={"diet-dot " + (m.veg ? "veg" : "nonveg")} />
              <b>{m.name}</b>
              <small>
                ₹{m.price} · {m.time}
              </small>
              <p>{m.desc}</p>
              <span className="phone-cust">
                <SlidersHorizontal size={9} /> Customise
              </span>
            </div>
            <div className="phone-card-media">
              <img className="phone-thumb" src={m.img} alt={m.name} />
              <button
                type="button"
                className="phone-add"
                onClick={() => setCart((n) => n + 1)}
              >
                + Add
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="phone-nav">
        <span className="active">
          <UtensilsCrossed size={13} />
          Menu
        </span>
        <span>
          <LayoutGrid size={13} />
          Categories
        </span>
        <span>
          <Search size={13} />
          Search
        </span>
        <span>
          <ShoppingBag size={13} />
          Cart{cart > 0 ? ` (${cart})` : ""}
        </span>
        <span>
          <ClipboardList size={13} />
          Orders
        </span>
      </div>
    </div>
  );
}

export function App({ page = "" }: { page?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [menu, open] = useState(false),
    [annual, toggle] = useState(false),
    [openFaq, setOpenFaq] = useState<number | null>(null);
  const nav = Object.entries(pages)
    .filter(([k]) => k && k !== "contact")
    .map(([k, v]) => (
      <a
        key={k}
        href={"#" + k}
        aria-current={page === k ? "page" : undefined}
      >
        {v[0]}
      </a>
    ));
  const sales = <a href="#contact">Contact Sales</a>;
  const book = (
    <a className="btn" href="#contact">
      Book a Demo
    </a>
  );
  useEffect(() => {
    const close = (e: Event) => {
      if (!(e.target as Element).closest("header")) open(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("focusin", close);
    };
  }, []);
  return (
    <MotionConfig reducedMotion="user">
      <header
        onClick={(e) => {
          if ((e.target as Element).closest("a")) open(false);
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape") open(false);
        }}
      >
        <div className="wrap bar">
          {logo}
          <nav>{nav}</nav>
          <div className="actions">
            {sales}
            {book}
          </div>
          <button
            className="burger"
            aria-label="Toggle navigation"
            aria-expanded={menu}
            onClick={() => open(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
        <AnimatePresence>
          {menu && (
            <motion.div
              className="drawer"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              {nav}
              {sales}
              {book}
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      <main id="top">
        <div className="wrap hero">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE }}
          >
            <h1>
              Contactless QR ordering built for faster table service
              <span>.</span>
            </h1>
            <p>
              Connect table QR menus, a live kitchen display (KDS), and unified
              billing in one restaurant platform.
            </p>
            <div className="buttons">
              <a href="#contact" className="btn">
                Book a Free Demo <ArrowRight size={18} />
              </a>
              <a
                href="#demo"
                className="btn outline"
                onClick={(e) => {
                  e.preventDefault();
                  dialog.current?.showModal();
                  video.current?.play().catch(() => {});
                }}
              >
                <Play size={15} fill="currentColor" />
                Watch Product Demo
              </a>
            </div>
            <div className="trust">
              {["0% Commission", "15-Min Setup", "Offline-Ready"].map((s, i) => {
                const Icon = [BadgePercent, Clock3, WifiOff][i];
                return (
                  <motion.span
                    key={s}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.25 + i * 0.08,
                      ease: EASE,
                    }}
                  >
                    <Icon size={17} />
                    {s}
                  </motion.span>
                );
              })}
            </div>
          </motion.div>
          <motion.div
            className="photo"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.12, ease: EASE }}
          >
            <PhoneMockup />
            <motion.a
              href="#demo"
              className="ticket"
              initial={{ opacity: 0, y: 14, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.45, ease: EASE }}
              whileHover={{ y: -3, scale: 1.02 }}
            >
              <i>
                <ChefHat />
              </i>
              <div>
                <b>Order sent to kitchen</b>
                <small>Table 08 · Just now</small>
              </div>
              <Check size={18} />
            </motion.a>
          </motion.div>
        </div>
        <dialog
          ref={dialog}
          onClose={() => video.current?.pause()}
          aria-label="Product walkthrough"
        >
          <div className="flex justify-between items-center p-4">
            <b>BuffetQR · Product walkthrough</b>
            <button
              aria-label="Close video"
              onClick={() => dialog.current?.close()}
            >
              <X />
            </button>
          </div>
          <video
            controls
            playsInline
            ref={video}
            preload="none"
            src="/tour.mp4"
          />
          <a
            className="more"
            href="#demo"
            onClick={() => dialog.current?.close()}
          >
            Try the interactive demo <ArrowRight />
          </a>
        </dialog>

        <Showcase />
        <section className="wrap" id="product">
          <h2>One platform for every shift</h2>
          <div className="grid md:grid-cols-2 gap-5">
            {features.map(([title, p], i) => {
              const Icon = [
                Smartphone,
                ChefHat,
                ReceiptText,
                MonitorSmartphone,
                Layers,
                ChartColumn,
              ][i];
              return (
                <motion.article
                  key={title}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT}
                  transition={{ duration: 0.5, delay: i * 0.06, ease: EASE }}
                  whileHover={{ y: -4 }}
                >
                  <Icon />
                  <h3>{title}</h3>
                  <p>{p}</p>
                </motion.article>
              );
            })}
          </div>
        </section>

        <motion.section
          id="demo"
          className="soft"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <div className="wrap">
            <h2>How QR ordering works</h2>
            <Preview />
          </div>
        </motion.section>
        <motion.section
          className="soft"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <div className="wrap split">
            <video
              controls
              playsInline
              preload="metadata"
              src="/tour.mp4"
              aria-label="Walkthrough of the four steps described in How It Works"
            />
            <div>
              <h2>From scan to settlement</h2>
              <p>
                Watch a guest order a chicken bowl, follow the ticket in the
                kitchen and combine two tables at checkout.
              </p>
              <a className="btn" href="#contact">
                <ScanLine size={18} />
                Book a live walkthrough
              </a>
            </div>
          </div>
        </motion.section>

        <section className="wrap" id="pricing">
          <h2>Zero commission on every plan</h2>
          <div className="tabs period">
            {["Monthly", "Annual · Save 20%"].map((s, i) => (
              <button
                key={s}
                aria-pressed={annual === !!i}
                onClick={() => toggle(!!i)}
              >
                {s}
              </button>
            ))}
          </div>
          <div className="grid lg:grid-cols-3 gap-5">
            {["Basic", "Professional", "Enterprise"].map((s, i) => {
              const price = [1499, 2999, 5999][i];
              return (
                <motion.article
                  key={s}
                  className={i === 1 ? "popular" : ""}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT}
                  transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
                  whileHover={{ y: -5 }}
                >
                  <h3>{s}</h3>
                  {i === 1 && <small>Most Popular</small>}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={annual ? "a" : "m"}
                      className="price"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2, ease: EASE }}
                    >
                      ₹{(annual ? price * 0.8 : price).toLocaleString("en-IN")}
                      <small> /mo</small>
                    </motion.div>
                  </AnimatePresence>
                  <p>
                    {annual
                      ? "₹" +
                        (price * 12 * 0.8).toLocaleString("en-IN") +
                        " billed annually"
                      : "Billed monthly"}
                    <br />
                    0% order commission
                  </p>
                  <p>
                    {
                      [
                        "Table QR menus and billing",
                        "Basic plus voice KDS and reports",
                        "Professional plus multi-outlet control",
                      ][i]
                    }
                  </p>
                  {book}
                </motion.article>
              );
            })}
          </div>
        </section>
        <Calculator />

        <div id="company">
          <Story />
          <motion.section
            className="soft"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <div className="wrap split">
              <h2>Built for busy restaurants</h2>
              <div>
                <p>
                  We built BuffetQR to cut the wait between a guest choosing a
                  dish and the kitchen starting it. Today, 20+ restaurant
                  clients can take direct orders without aggregator
                  commissions.
                </p>
                <p>
                  From a single café to a multi-branch chain, each restaurant’s
                  orders, bills and reports stay isolated. Get started in 15
                  minutes with the devices you already own.
                </p>
                <a href="#product" className="more">
                  Explore BuffetQR <ArrowRight />
                </a>
              </div>
            </div>
          </motion.section>
        </div>

        <motion.section
          id="faqs"
          className="wrap split"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <h2>Service & setup</h2>
          <div>
            {faq.map(([q, a], i) => {
              const isOpen = openFaq === i;
              return (
                <div
                  key={q}
                  className="faq-item"
                  data-open={isOpen || undefined}
                >
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                  >
                    <span>{q}</span>
                    <Plus />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: EASE }}
                        style={{ overflow: "hidden" }}
                      >
                        <p>{a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </motion.section>

        <motion.section
          id="contact"
          className="soft"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <div className="wrap split">
            <div>
              <h2>Book a free demo</h2>
              <p>
                We’ll walk through your menu setup, kitchen tickets and billing
                needs. Leave a number so our team can arrange a time by phone or
                WhatsApp.
              </p>
              {Object.entries(import.meta.env)
                .filter(([k]) =>
                  ["VITE_PHONE", "VITE_EMAIL", "VITE_LOCATION"].includes(k),
                )
                .map(([k, v]) => (
                  <div key={k}>
                    <a
                      href={
                        k.endsWith("PHONE")
                          ? "tel:" + v
                          : k.endsWith("EMAIL")
                            ? "mailto:" + v
                            : undefined
                      }
                    >
                      {String(v)}
                    </a>
                  </div>
                ))}
            </div>
            <Booking />
          </div>
        </motion.section>
      </main>
      <footer className="wrap">
        <div>
          {logo}
          <p>
            QR ordering, kitchen display
            <br />
            and restaurant billing.
          </p>
          <small>© {new Date().getFullYear()} BuffetQR</small>
        </div>
        <div>
          <b>Platform</b>
          <a href="#product">Product overview</a>
          <a href="#demo">Interactive demo</a>
          <a href="#pricing">Plans & pricing</a>
        </div>
        <div>
          <b>Company</b>
          <a href="#company">About BuffetQR</a>
          <a href="#faqs">FAQs</a>
          {sales}
        </div>
        <div>
          <b>Request a callback</b>
          <Booking quick />
        </div>
      </footer>
    </MotionConfig>
  );
}
