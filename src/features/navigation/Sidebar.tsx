import { useEffect, useState } from "react";
import { Menu } from "antd";
import type { MenuProps } from "antd";
import { getCountries, getDenominationsByCountry } from "./navigation";
import type { CoinType } from "../../shared/types";

interface SidebarProps {
  onSelect: (coinTypeId: number, country: string, denomination: string) => void;
}

const Sidebar = ({ onSelect }: SidebarProps) => {
  const [countries, setCountries] = useState<string[]>([]);
  const [denominations, setDenominations] = useState<Record<string, CoinType[]>>({});

  useEffect(() => {
    getCountries().then(setCountries).catch(console.error);
  }, []);

  useEffect(() => {
    if (countries.length === 0) return;
    Promise.all(
      countries.map((c) =>
        getDenominationsByCountry(c).then((d) => ({ country: c, denominations: d })),
      ),
    )
      .then((results) => {
        const map: Record<string, CoinType[]> = {};
        results.forEach((r) => { map[r.country] = r.denominations; });
        setDenominations(map);
      })
      .catch(console.error);
  }, [countries]);

  const items: MenuProps["items"] = countries.map((country) => ({
    key: country,
    label: country,
    children: (denominations[country] ?? []).map((ct) => ({
      key: String(ct.id),
      label: ct.denomination,
    })),
  }));

  const handleSelect = ({ key }: { key: string }) => {
    for (const country of countries) {
      const match = (denominations[country] ?? []).find((ct) => String(ct.id) === key);
      if (match) {
        onSelect(match.id, country, match.denomination);
        return;
      }
    }
  };

  return (
    <Menu
      mode="inline"
      style={{ height: "100%" }}
      items={items}
      onSelect={handleSelect}
    />
  );
};

export default Sidebar;