export default function CSLPInternationalSite() {
  const services = [
    {
      title: "Transport routier",
      text: "Messagerie, groupage, express et camion complet entre l’Europe et le Maroc.",
      icon: "🚚",
    },
    {
      title: "Import / Export",
      text: "Gestion fluide de vos expéditions dans les deux sens avec coordination sur mesure.",
      icon: "📦",
    },
    {
      title: "Formalités douanières",
      text: "Prise en charge des démarches douanières pour sécuriser vos flux.",
      icon: "🛃",
    },
    {
      title: "Suivi précis",
      text: "Communication transparente et accompagnement réactif à chaque étape.",
      icon: "📍",
    },
  ];

  const markets = [
    "Portugal",
    "Espagne",
    "France",
    "Italie",
    "Allemagne",
    "UK",
    "Irlande",
    "Belgique",
    "Luxembourg",
    "Pays-Bas",
    "Pologne",
    "Danemark",
    "Norvège",
    "Finlande",
    "Suisse",
    "Maroc",
    "Autriche",
    "Roumanie",
    "Suède",
    "Turquie",
    "Ibiza",
  ];

  const highlights = [
    {
      title: "Fiabilité",
      text: "Vos marchandises voyagent dans les délais avec un suivi précis.",
      theme: "dark",
    },
    {
      title: "Flexibilité",
      text: "Chaque demande est étudiée pour proposer la bonne solution selon le budget et le délai.",
      theme: "lightBlue",
    },
    {
      title: "Douane",
      text: "Un accompagnement opérationnel pour simplifier les formalités lorsque nécessaire.",
      theme: "light",
    },
    {
      title: "Réactivité",
      text: "Une équipe à l’écoute pour répondre rapidement à vos demandes de transport et de devis.",
      theme: "darkSlate",
    },
  ];

  const logoSrc = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQQAAACrCAYAAABfINg2AABYUElEQVR4nO3deXBU9f3/8deZLdvKbpnNspQNs2xWkDibZQmPCAQdUeqgR8ETUSxSiW/Lj7qiJd+x9D1KPVk0KoKCA0VQxHqfT0UQpQ4rXWqKQWmEmWG5hLJZZjLJ7Mzs7v39k5k9mWQmM9kk3/fzPPOd3z3f75zvPOd8zpl7m2EYB4vFYrFYLBaLxWKxWCwWi8VisVgsFovFYrFYLBaLxWKxWCwWi8VisVgsFovFYrFYLBaLxWKxWCwWi8VisVgsFovFYrFYLBaLxWKxWCwWi8VisVgsFovFYrFYLBaLxWKxWCwWi8VisVgsFovFYrFYLBaLxWKxWCwWi8VisVgsFovFYrFYLBaLxWKxWCwWi8VisVgsFovFYrFYLBaLxWKxWCwWi8VisVgsFovFYrFYLBaLxWKxWCwWi8VisVgsFovFYrFYLBaLxWKxWCwWi8VisVgsFovFYrFYLBaLxWKxWCwWi8VisVgsFovFYrFYLBaLxWKxWCwWi8VisVgsFovFYrFYLBaLxWKxWCwWi8VisVgsFovFYrFYLBaLxWKxWCwWi8VisVgsFovFYrFYLBaLxWKxWCwWi8VisVgsFovFYrFYLBaLxWKxWCwWi8VisVgsFovFYrFYLBaLxWKxWCwWi8VisVgsFovFYrFYLBaLxWLx3xkPPPAAtm7diocffhjt27dH7969kZCQgJtvvhl79+7FnDlzkJaWhjvvvBOFhYXIyMjAww8/jP79+2PlypVYuHAh+vbtizfeeANXXnklWrdujYEDB+LUqVP49ttvceGFF+K5557DkCFDkJubi3Xr1uHyyy/H4MGDUVhYiP379+PcuXMYPXo0MjIy8NFHH+Hhhx/G0qVL0bVrV2zatAk7d+7Eli1bcM8992D58uXYu3cv3nnnHXz++ed49NFHcfDgQWzbtg1dunTB4sWLsWDBAnz++edYu3YtvvnmG1x//fVYtmwZdu/ejQ0bNuDzzz/HggUL8N5772H58uU4ffo0FixYgMTERPzwww/IzMzElClT8Pzzz+Orr75C3759cf3112P+/PnYvXs3fvrpJ0ydOhWjR4/G6NGjMWvWLAQGBuLFF1/E7t27sXfvXgwePBj33nsvli5dipEjR2Lx4sV4/fXXMX78eMTHx2P48OH47LPPcPfdd+P555/HV199hZ9++gm9e/fGxIkT8d5772HixIno0aMH2rVrh8GDB2P58uVYu3Ytli9fjuXLl2Ps2LH49ttvceedd2LatGkYPXo0Xn75ZRw5cgQ5OTmIiIiAsbExfv/9d4wYMQJNmzbF4sWLsWfPHixYsABTp05F9+7d0aVLF7z55pv44YcfMHLkSDzzzDOYMWMGnnjiCTz00ENYs2YNpk+fjoULF2LRokUYO3Ys5syZg0GDBmH58uX45ptv8PDDD+Pmm2/Gww8/jMTERNx3332YMWMGTp06hU8++QS7du3C/PnzMW7cOAwYMAAfffQR5s+fj8mTJ2PAgAGYOHEiTpw4gW+++Qbnn38+xo8fj4ULF2L79u24//77cf7552PAgAH4/vvvMWnSJGzatAmvvfYaMjIycP311+PChQv4+uuvceDAAWRkZGDWrFno2rUrVq1ahVmzZuGHH35A48aN8fPPP+Oxxx7DxIkTkZKSgq+//hqDBg3CrFmz8O233+L48eO44YYbMGTIEFy7dg0PPfQQpk2bhqeeegrPPPMMNmxYgVWrVuH777/HrFmz8Prrr+P111/HwIED8f3332PcuHE4efIkfvzxR7z88st47LHHsHjxYvj5+WH58uU4efIkLr74YlxxxRXYvXs3nnzySRw8eBC5ubnYtWsXxowZg6FDh2L58uUYOHAg3n77bVx88cU4efIkLr74YgwdOhQvvvgiBg8ejNWrV2P58uV44YUXsHXrVixYsAC9e/eGv78/7r33XqxZswYvv/wy5s2bh127duGFF17A4MGD8f333+P48eO48847sWzZMsyfPx9vvvkmFixYgDfffBMvv/wyJk2ahA8++ACvvvoqdu3ahQEDBuD555/Hm2++iXXr1mH37t248cYbMWDAAJx22mn47rvv8PPPP+PWW2/FsWPH8OCDD+Kaa67B8uXL8cwzz+DgwYO48847sXDhQsycOROvv/46li9fjsTERPj5+eH48eN4/fXXcdlll2H58uVYuXIlRo0ahf3792P06NF49NFHcd1112Hbtm24//77sWHDBvz444/4/PPPMWvWLAwZMgSjR49GdHQ0Tpw4gYkTJ2L06NHo2rUr5syZg+effx4zZ87ExIkT8d5772H58uUYMWIEBgwYgB9++AFNmjTBo48+igULFmD37t24/fbbMWDAAJw8eRKTJ0/G3Llz8frrr+P48ePYsmULnnvuOTz77LOYOHEiJk+ejJkzZ2L06NHo3r07pk6dig8++AAzZ87E7NmzMWfOHGRlZeHGG2/EyJEjsWHDBsyfPx+33norysrKsH37dkyaNAmpqam46aab8Msvv2DlypVYuHAhJk6ciP379+Pee+/F5MmT8fHHH2P27NlYt24d1q1bh7fffht79+7FwoULsW3bNjz66KP48MMPMXHiREycOBHvv/8+PvzwQ7z33ns4efIkvvvuO4wZMwYzZ87EqlWr8MILL+DLL79Ebm4uTpw4gTVr1mD37t14+OGHMWfOHMydOxdz5szB5MmT8fPPP2PZsmV44YUXsGfPHgQFBWHKlClYv349Vq1ahWHDhmHVqlUYO3YsFi1ahGHDhmHSpElYv349Nm3ahM8++wz79+9Hbm4uMjMzcezYMfzyyy+YNWsW9u7di3HjxqFz586YOXMmHnzwQcyfPx9z587F7NmzMXr0aDzyyCN45ZVX8M0332DixIlYvHgxVq1ahZEjR2LJkiWYO3cuvvjiC4wdOxYbN27Evn37sGvXLsyePRu33XYbZs2ahQULFuDrr7/GrFmz8Oabb+KOO+7A6NGj8fvvv2P37t3Yu3cvfvnlF1x11VV46qmnMGnSJLz44ov4/fffMWvWLKxfvx4TJ07E3LlzMWbMGGzatAmjR49Gbm4uXn31Vfz111/45ptvMG3aNMycOROvvfYa/vzzT/Tr1w8rV67E008/jWnTpqFfv34YPXo0Dh48iIULF2L79u0YOXIkPv74YzzyyCOYN28eli9fjrVr12LlypW44447cPfdd+P111/Hyy+/jNatW2PlypV45JFHcPjwYWRmZuLtt9/GmDFj8Mgjj2DEiBF48MEH8e2332LAgAF44YUXsHz5cqxbtw7PP/88PvjgA1x77bV49NFHceedd2LlypVYvXo1xo0bh9mzZ+P999/H3LlzcdVVV+Gpp57CihUr8Pzzz6NLly7YunUrpk6dipkzZ+L06dPYvHkzNmzYgOHDh+PVV19FWVkZpk2bhgULFuDNN99Efn4+9u3bh9GjR+Ppp5/GqlWrMHjwYLz44otYv349duzYgWPHjuHixYuYMWMGNmzYgClTpuC2227DxIkTceTIEfj6+uLKK6/E448/jnXr1mHJkiVYu3YtBg8ejLfeegvz5s3DxIkTceLECfTr1w+PP/44nnjiCUydOhVPPfUUPvnkE0ydOhW9e/fGww8/jLlz52L06NHo06cPpk6diocffhiLFi3Crl27MHjwYEydOhXPPPMM1q5di4ULF+L06dN45ZVX8Nprr2H27Nl4+eWXcfDgQXz88cd46qmn8Nlnn2H16tWYM2cOJk6ciIcffhgLFizAihUr8Oabb2L58uWYO3cuRo8ejRUrVmD06NGYOXMmJk+ejPfee++/mNlnV4/HYrFYLBaLxWKxWCwWi8VisVgsFovFYrFYLBaLxWKxWCwWi8VisVgsFovFYrFYLBaLxWKxWCwWi8VisVgsFovFYrFYLBaLxWKxWCwWi8VisVgsFovFYrFYLBaLxWKxWCwWi8VisVgsFovFYrFYLBaLxWKxWCwWi8VisVgsFovFYrFYLBaLxWKxWCwWi8VisVgsFovFYrFYLBaLxWKxWCwWi8VisVgsFovFYrFYLBaLxWKxWCwWi8VisVgsFovFYrFYLBaLxWKxWCwWi8VisVgsFovFYrFYLBaLxWKxWCwWi8VisVgsFovFYrFYLBaLxWLxv5j/AZWdEB1h0gM6AAAAAElFTkSuQmCC";

  const highlightClass = (theme) => {
    switch (theme) {
      case "dark":
        return "bg-blue-950 text-white";
      case "lightBlue":
        return "bg-blue-50 text-slate-900";
      case "darkSlate":
        return "bg-slate-900 text-white";
      default:
        return "bg-slate-50 text-slate-900";
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <img src={logoSrc} alt="CSLP INTERNATIONAL" className="h-14 w-auto" />
            <div className="hidden sm:block">
              <p className="text-sm font-semibold tracking-[0.18em] text-blue-900">
                CSLP INTERNATIONAL
              </p>
              <p className="text-xs text-slate-500">Transport Europe & Maroc</p>
            </div>
          </div>

          <nav className="hidden items-center gap-8 text-sm text-slate-600 lg:flex">
            <a href="#services" className="transition hover:text-blue-900">
              Services
            </a>
            <a href="#zones" className="transition hover:text-blue-900">
              Zones desservies
            </a>
            <a href="#contact" className="transition hover:text-blue-900">
              Contact
            </a>
          </nav>

          <a
            href="#contact"
            className="rounded-full bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
          >
            Demander un devis
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1494412651409-8963ce7935a7?auto=format&fit=crop&w=1600&q=80"
          alt="Camion logistique"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white/60" />

        <div className="relative mx-auto grid min-h-[88vh] max-w-7xl gap-10 px-6 py-16 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="mb-5 inline-flex rounded-full border border-blue-100 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-blue-900 shadow-sm">
              Europe • Maroc • Logistique sur mesure
            </div>

            <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-blue-950 md:text-6xl">
              Le transporteur de confiance pour vos expéditions en Europe et au Maroc.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700">
              CSLP INTERNATIONAL organise vos transports avec rapidité, fiabilité et flexibilité,
              du colis unique au camion complet.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="rounded-full bg-blue-900 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-800"
              >
                Obtenir un devis rapide
              </a>
              <a
                href="#services"
                className="rounded-full border border-slate-300 bg-white/90 px-7 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-blue-900 hover:text-blue-900"
              >
                Découvrir nos services
              </a>
            </div>

            <div className="mt-10 grid max-w-2xl grid-cols-2 gap-4 md:grid-cols-4">
              {[
                ["Messagerie", "Express"],
                ["Import", "Export"],
                ["Douane", "Assistance"],
                ["Europe", "Maroc"],
              ].map(([title, sub]) => (
                <div
                  key={title}
                  className="rounded-2xl border border-white/70 bg-white/80 p-4 shadow-sm backdrop-blur"
                >
                  <p className="text-sm font-semibold text-blue-950">{title}</p>
                  <p className="mt-1 text-sm text-slate-500">{sub}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:pl-8">
            <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-2xl">
              <div className="rounded-[28px] bg-blue-950 p-7 text-white">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-200">
                  Demande rapide
                </p>
                <h2 className="mt-4 text-3xl font-semibold leading-tight">
                  Une solution logistique adaptée à vos délais et à votre budget.
                </h2>
                <p className="mt-4 text-sm leading-7 text-blue-100">
                  Besoin d’un transport urgent, régulier ou spécifique ? Nous vous accompagnons avec
                  un service clair, réactif et professionnel.
                </p>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-slate-50 p-5">
                  <p className="text-sm text-slate-500">Téléphone</p>
                  <p className="mt-2 text-lg font-semibold text-slate-900">01 88 60 61 00</p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-5">
                  <p className="text-sm text-slate-500">Email</p>
                  <p className="mt-2 break-all text-lg font-semibold text-slate-900">
                    ccarvalho@scslp-international.fr
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-blue-100 bg-blue-50 p-5">
                <p className="text-sm text-slate-500">Adresse</p>
                <p className="mt-2 text-base font-semibold text-blue-950">
                  25 rue de Ponthieu
                  <br />
                  75008 Paris
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            Nos services
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-blue-950 md:text-4xl">
            Une organisation transport claire, efficace et pensée pour les entreprises.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl">
                {service.icon}
              </div>
              <h3 className="mt-5 text-xl font-semibold text-blue-950">{service.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{service.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="zones" className="bg-slate-50">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
              Zones desservies
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-blue-950 md:text-4xl">
              Une couverture stratégique à travers l’Europe et le Maroc.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600">
              Nous accompagnons les entreprises sur leurs flux import et export avec des solutions
              souples, sécurisées et adaptées aux contraintes terrain.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {markets.map((market) => (
                <span
                  key={market}
                  className="rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-medium text-blue-900 shadow-sm"
                >
                  {market}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-xl">
            <div className="grid gap-5 md:grid-cols-2">
              {highlights.map((item) => (
                <div key={item.title} className={`rounded-3xl p-6 ${highlightClass(item.theme)}`}>
                  <p className="text-sm uppercase tracking-[0.2em] opacity-70">Atout</p>
                  <p className="mt-4 text-2xl font-semibold">{item.title}</p>
                  <p className="mt-3 text-sm leading-7 opacity-90">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 py-20">
  <div className="rounded-[36px] bg-blue-950 px-8 py-12 text-white shadow-2xl md:px-12">
    <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-200">Contact</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
          Demandez votre devis personnalisé dès aujourd’hui.
        </h2>
        <p className="mt-5 max-w-2xl text-base leading-8 text-blue-100">
          CSLP INTERNATIONAL vous accompagne pour vos expéditions entre l’Europe et le Maroc.
        </p>
      </div>

      <div className="grid gap-4">
        <div className="rounded-2xl bg-white/10 p-5 backdrop-blur">
          <p className="text-sm text-blue-200">Adresse</p>
          <p className="mt-2 text-lg font-semibold">25 rue de Ponthieu, 75008 Paris</p>
        </div>

        <div className="rounded-2xl bg-white/10 p-5 backdrop-blur">
          <p className="text-sm text-blue-200">Email</p>
          <a href="mailto:ccarvalho@scslp-international.fr" className="mt-2 block text-lg font-semibold underline">
            ccarvalho@scslp-international.fr
          </a>
        </div>

        <div className="rounded-2xl bg-white/10 p-5 backdrop-blur">
          <p className="text-sm text-blue-200">Téléphone</p>
          <a href="tel:+33188606100" className="mt-2 block text-lg font-semibold underline">
            01 88 60 61 00
          </a>
        </div>

        <div className="rounded-2xl bg-white/10 p-5 backdrop-blur">
          <p className="text-sm text-blue-200">Horaires</p>
          <p className="mt-2 text-lg font-semibold">
            08h30 - 12h30<br />
            14h00 - 17h30
          </p>
        </div>

        <a href="tel:+33188606100" className="mt-2 inline-flex items-center justify-center rounded-full bg-white text-blue-900 px-6 py-3 font-semibold">
          Appeler maintenant
        </a>
      </div>
    </div>
  </div>
</section>

<footer className="border-t border-slate-200 bg-white">
  <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
    <p>© CSLP INTERNATIONAL — Transport & Logistique Europe – Maroc</p>
    <p>25 rue de Ponthieu, 75008 Paris</p>
  </div>
</footer>

</div>
);
}
