import { useMemo, useState } from "react";
import {
  ArrowDownLeft,
  ArrowUpLeft,
  Bell,
  CalendarDays,
  Check,
  ChevronLeft,
  CircleDollarSign,
  CreditCard,
  Flag,
  LayoutDashboard,
  Lightbulb,
  Menu,
  MoreHorizontal,
  Pencil,
  Plus,
  Receipt,
  Search,
  Settings2,
  Sparkles,
  Target,
  TrendingDown,
  TrendingUp,
  Wallet,
  X,
} from "lucide-react";

type Goal = {
  id: number;
  title: string;
  saved: number;
  target: number;
  due: string;
  color: string;
  icon: "home" | "trip" | "emergency";
};

type Expense = {
  id: number;
  title: string;
  category: string;
  amount: number;
  date: string;
  icon: "cart" | "home" | "car" | "coffee";
};

const initialGoals: Goal[] = [
  { id: 1, title: "קרן חירום", saved: 8400, target: 12000, due: "30.06.2025", color: "violet", icon: "emergency" },
  { id: 2, title: "חופשה ביוון", saved: 4200, target: 6500, due: "15.08.2025", color: "teal", icon: "trip" },
  { id: 3, title: "מקדמה לדירה", saved: 18700, target: 50000, due: "01.01.2026", color: "orange", icon: "home" },
];

const initialExpenses: Expense[] = [
  { id: 1, title: "קניות בסופר", category: "מזון", amount: 386, date: "היום, 09:42", icon: "cart" },
  { id: 2, title: "שכירות", category: "דיור", amount: 4200, date: "אתמול, 12:10", icon: "home" },
  { id: 3, title: "דלק", category: "תחבורה", amount: 240, date: "12 במאי, 18:30", icon: "car" },
  { id: 4, title: "קפה עם חברים", category: "בילויים", amount: 54, date: "11 במאי, 16:15", icon: "coffee" },
];

const tips = [
  { number: "01", title: "כלל 24 השעות", text: "מתלבטים לגבי קנייה? חכו יום אחד. רוב הדחפים עוברים עד אז.", tone: "lavender" },
  { number: "02", title: "העבירו ביום המשכורת", text: "הגדירו העברה אוטומטית לחיסכון לפני שהכסף מתחיל להיעלם.", tone: "mint" },
  { number: "03", title: "בדקו מנויים", text: "עברו על החיובים החודשיים ובטלו שירותים שכבר לא בשימוש.", tone: "peach" },
];

const money = new Intl.NumberFormat("he-IL", { style: "currency", currency: "ILS", maximumFractionDigits: 0 });

function iconForExpense(icon: Expense["icon"]) {
  if (icon === "cart") return <Receipt size={19} />;
  if (icon === "home") return <Wallet size={19} />;
  if (icon === "car") return <CreditCard size={19} />;
  return <CircleDollarSign size={19} />;
}

function goalIcon(icon: Goal["icon"]) {
  if (icon === "trip") return <Sparkles size={20} />;
  if (icon === "home") return <Wallet size={20} />;
  return <ShieldIcon />;
}

function ShieldIcon() {
  return <Flag size={20} />;
}

export default function Home() {
  const [goals, setGoals] = useState(initialGoals);
  const [expenses, setExpenses] = useState(initialExpenses);
  const [activeNav, setActiveNav] = useState("סקירה כללית");
  const [isGoalFormOpen, setGoalFormOpen] = useState(false);
  const [isExpenseFormOpen, setExpenseFormOpen] = useState(false);
  const [goalTitle, setGoalTitle] = useState("");
  const [goalTarget, setGoalTarget] = useState("");
  const [expenseTitle, setExpenseTitle] = useState("");
  const [expenseAmount, setExpenseAmount] = useState("");
  const [notice, setNotice] = useState("");

  const totalSaved = goals.reduce((sum, goal) => sum + goal.saved, 0);
  const totalTarget = goals.reduce((sum, goal) => sum + goal.target, 0);
  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const savingsPercent = Math.round((totalSaved / totalTarget) * 100);
  const categoryTotals = useMemo(() => {
    const totals: Record<string, number> = {};
    expenses.forEach((expense) => { totals[expense.category] = (totals[expense.category] || 0) + expense.amount; });
    return Object.entries(totals).sort((a, b) => b[1] - a[1]);
  }, [expenses]);

  const showNotice = (message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 2800);
  };

  const addGoal = (event: React.FormEvent) => {
    event.preventDefault();
    const target = Number(goalTarget);
    if (!goalTitle.trim() || !target) return;
    setGoals((current) => [...current, { id: Date.now(), title: goalTitle, saved: 0, target, due: "31.12.2025", color: "blue", icon: "emergency" }]);
    setGoalTitle(""); setGoalTarget(""); setGoalFormOpen(false); showNotice("היעד נוסף בהצלחה");
  };

  const addExpense = (event: React.FormEvent) => {
    event.preventDefault();
    const amount = Number(expenseAmount);
    if (!expenseTitle.trim() || !amount) return;
    setExpenses((current) => [{ id: Date.now(), title: expenseTitle, category: "אחר", amount, date: "היום, עכשיו", icon: "coffee" }, ...current]);
    setExpenseTitle(""); setExpenseAmount(""); setExpenseFormOpen(false); showNotice("ההוצאה נוספה לסיכום החודשי");
  };

  return (
    <div className="app-shell" dir="rtl">
      <aside className="sidebar">
        <div className="brand-lockup">
          <div className="brand-mark"><span>ס</span></div>
          <div><strong>SaveWise</strong><small>חוסכים בראש שקט</small></div>
        </div>
        <div className="side-label">התפריט שלי</div>
        <nav className="main-nav" aria-label="ניווט ראשי">
          {[{ label: "סקירה כללית", icon: <LayoutDashboard size={19} /> }, { label: "הוצאות", icon: <Receipt size={19} /> }, { label: "יעדי חיסכון", icon: <Target size={19} /> }, { label: "טיפים לחיסכון", icon: <Lightbulb size={19} /> }].map((item) => (
            <button key={item.label} className={activeNav === item.label ? "nav-item active" : "nav-item"} onClick={() => setActiveNav(item.label)}>
              {item.icon}<span>{item.label}</span>{item.label === "הוצאות" && <span className="nav-count">4</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="side-label">החשבון שלי</div>
          <button className="nav-item" onClick={() => showNotice("ההגדרות יתווספו בקרוב")}><Settings2 size={19} /><span>הגדרות</span></button>
          <div className="side-profile"><div className="avatar">י</div><div><strong>יעל כהן</strong><small>תוכנית חכמה</small></div><MoreHorizontal size={18} /></div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <button className="mobile-menu" aria-label="פתיחת תפריט"><Menu size={22} /></button>
          <div className="breadcrumb"><span>החשבון שלי</span><ChevronLeft size={14} /><strong>{activeNav}</strong></div>
          <div className="topbar-actions"><button className="icon-button" aria-label="חיפוש"><Search size={19} /></button><button className="icon-button notification" aria-label="התראות"><Bell size={19} /><i /></button><div className="top-avatar">י</div></div>
        </header>

        <div className="page-wrap">
          <section className="welcome-row">
            <div><p className="eyebrow">יום שלישי, 13 במאי 2025 <span className="sun-dot">•</span></p><h1>בוקר טוב, יעל <span>👋</span></h1><p className="subheading">צעד קטן היום, שקט גדול מחר.</p></div>
            <div className="quick-actions"><button className="outline-button" onClick={() => setExpenseFormOpen(true)}><Plus size={17} /> הוצאה חדשה</button><button className="primary-button" onClick={() => setGoalFormOpen(true)}><Target size={17} /> יעד חדש</button></div>
          </section>

          <section className="stat-grid" aria-label="סיכום כספי">
            <article className="stat-card featured"><div className="stat-card-head"><span>סך החיסכון</span><span className="stat-icon purple"><Wallet size={19} /></span></div><div className="stat-value">{money.format(totalSaved)}</div><div className="stat-foot"><span className="positive"><TrendingUp size={14} /> 12.5%</span><span>מהחודש שעבר</span></div><div className="sparkline purple-line"><i /><i /><i /><i /><i /><i /><i /></div></article>
            <article className="stat-card"><div className="stat-card-head"><span>הוצאות החודש</span><span className="stat-icon coral"><ArrowDownLeft size={19} /></span></div><div className="stat-value">{money.format(totalExpenses)}</div><div className="stat-foot"><span className="negative"><TrendingDown size={14} /> 4.2%</span><span>פחות מהחודש שעבר</span></div><div className="sparkline coral-line"><i /><i /><i /><i /><i /><i /><i /></div></article>
            <article className="stat-card"><div className="stat-card-head"><span>יעדים פעילים</span><span className="stat-icon teal"><Target size={19} /></span></div><div className="stat-value">{goals.length}</div><div className="stat-foot"><span className="neutral">{savingsPercent}%</span><span>הושלם בממוצע</span></div><div className="mini-progress"><span style={{ width: `${savingsPercent}%` }} /></div></article>
          </section>

          <section className="dashboard-grid">
            <article className="panel goals-panel"><div className="panel-heading"><div><h2>יעדי החיסכון שלי</h2><p>הדרך שלך למטרות הגדולות</p></div><button className="text-button" onClick={() => { setActiveNav("יעדי חיסכון"); showNotice("מציגים את כל יעדי החיסכון"); }}>לכל היעדים <ChevronLeft size={15} /></button></div><div className="goal-list">{goals.slice(0, 3).map((goal) => { const percent = Math.min(100, Math.round((goal.saved / goal.target) * 100)); return <div className="goal-row" key={goal.id}><div className={`goal-symbol ${goal.color}`}>{goalIcon(goal.icon)}</div><div className="goal-main"><div className="goal-title-line"><strong>{goal.title}</strong><span>{percent}%</span></div><div className="goal-progress"><span className={goal.color} style={{ width: `${percent}%` }} /></div><div className="goal-meta"><span>{money.format(goal.saved)} <em>מתוך {money.format(goal.target)}</em></span><span>יעד: {goal.due}</span></div></div><button className="edit-button" aria-label={`עריכת ${goal.title}`} onClick={() => showNotice("עריכת יעד תתווסף בקרוב")}><Pencil size={16} /></button></div>; })}</div><button className="add-goal-link" onClick={() => setGoalFormOpen(true)}><Plus size={17} /> הוסיפו יעד חדש</button></article>

            <article className="panel spending-panel"><div className="panel-heading"><div><h2>לאן הכסף הולך?</h2><p>פירוט הוצאות — מאי 2025</p></div><button className="select-button">החודש <ChevronLeft size={14} /></button></div><div className="spending-body"><div className="donut-wrap"><div className="donut"><div className="donut-center"><strong>{money.format(totalExpenses)}</strong><span>סה״כ</span></div></div></div><div className="legend">{categoryTotals.slice(0, 4).map(([category, total], index) => <div className="legend-row" key={category}><span className={`legend-dot dot-${index}`} /><span>{category}</span><strong>{money.format(total)}</strong></div>)}</div></div><div className="spending-insight"><div className="insight-icon"><Lightbulb size={17} /></div><p><strong>יש כאן הזדמנות.</strong> הוצאות המזון עלו ב־8% החודש. תכנון קניות שבועי יכול לחסוך לך כ־{money.format(180)}.</p><ChevronLeft size={17} /></div></article>
          </section>

          <section className="lower-grid">
            <article className="panel transactions-panel"><div className="panel-heading"><div><h2>פעולות אחרונות</h2><p>ההוצאות האחרונות שלך</p></div><button className="text-button" onClick={() => { setActiveNav("הוצאות"); showNotice("מציגים את כל ההוצאות"); }}>לכל הפעולות <ChevronLeft size={15} /></button></div><div className="transaction-list">{expenses.slice(0, 4).map((expense) => <div className="transaction-row" key={expense.id}><div className={`transaction-icon category-${expense.icon}`}>{iconForExpense(expense.icon)}</div><div className="transaction-details"><strong>{expense.title}</strong><span>{expense.category} · {expense.date}</span></div><strong className="transaction-amount">−{money.format(expense.amount)}</strong></div>)}</div></article>
            <article className="panel tip-panel"><div className="panel-heading"><div><h2>טיפ קטן, שינוי גדול</h2><p>רעיונות שיעזרו לך להתקדם</p></div><div className="tip-spark"><Sparkles size={18} /></div></div><div className="tip-carousel">{tips.map((tip) => <div className={`tip-card ${tip.tone}`} key={tip.number}><span className="tip-number">{tip.number}</span><h3>{tip.title}</h3><p>{tip.text}</p><button onClick={() => showNotice("הטיפ נשמר למועדפים")} aria-label="שמירת טיפ"><ArrowUpLeft size={16} /></button></div>)}</div><div className="carousel-dots"><i className="active" /><i /><i /></div></article>
          </section>

          <footer className="footer-note"><Check size={14} /> הנתונים שלך מאובטחים ונשמרים אצלך בלבד <span>·</span> עודכנת לאחרונה לפני 2 דקות</footer>
        </div>
      </main>

      {isGoalFormOpen && <div className="modal-backdrop" onClick={() => setGoalFormOpen(false)}><form className="modal" onSubmit={addGoal} onClick={(event) => event.stopPropagation()}><button type="button" className="modal-close" onClick={() => setGoalFormOpen(false)}><X size={18} /></button><div className="modal-icon purple"><Target size={21} /></div><h2>יעד חיסכון חדש</h2><p>מה החלום הבא שלך?</p><label>שם היעד<input autoFocus value={goalTitle} onChange={(event) => setGoalTitle(event.target.value)} placeholder="למשל: חופשה בקיץ" /></label><label>סכום יעד<input type="number" min="1" value={goalTarget} onChange={(event) => setGoalTarget(event.target.value)} placeholder="₪ 0" /></label><button className="primary-button full" type="submit">הוספת יעד <Plus size={17} /></button></form></div>}
      {isExpenseFormOpen && <div className="modal-backdrop" onClick={() => setExpenseFormOpen(false)}><form className="modal" onSubmit={addExpense} onClick={(event) => event.stopPropagation()}><button type="button" className="modal-close" onClick={() => setExpenseFormOpen(false)}><X size={18} /></button><div className="modal-icon coral"><Receipt size={21} /></div><h2>הוצאה חדשה</h2><p>רישום קטן שעוזר לראות את התמונה.</p><label>על מה שילמתם?<input autoFocus value={expenseTitle} onChange={(event) => setExpenseTitle(event.target.value)} placeholder="למשל: קפה" /></label><label>סכום<input type="number" min="1" value={expenseAmount} onChange={(event) => setExpenseAmount(event.target.value)} placeholder="₪ 0" /></label><button className="primary-button full" type="submit">הוספת הוצאה <Plus size={17} /></button></form></div>}
      {notice && <div className="toast"><Check size={16} /> {notice}</div>}
    </div>
  );
}
