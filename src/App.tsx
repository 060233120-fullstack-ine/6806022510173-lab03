// App: component แม่ เก็บข้อมูลและส่งลงไปให้ลูก
//
import { useState } from "react";
import { useDocumentTitle } from "./hooks/useDocumentTitle";
import type { Equipment } from "./types";
import { EquipmentList } from "./components/EquipmentList";
import { loadItems, saveItems } from "./data/store";
import { listAvailable, borrowItem, returnItem, removeItem } from "./domain/borrowRules";
import { AddForm } from "./components/AddForm";
import { addItem } from "./domain/borrowRules";

// CP1 หน้าจอนิ่ง (ยังไม่มี state)
//   - const items = loadItems();
//   - ใส่ <EquipmentList items={items} />
//   - แสดงบรรทัดสรุป "มีอุปกรณ์ 4 รายการ · ว่าง 2" นับที่ว่างด้วย listAvailable(items)
//
// CP2 ยืม คืน ลบ
//   - เปลี่ยน items เป็น useState<Equipment[]>(loadItems)
//   - เขียน handleBorrow, handleReturn, handleRemove
//     แต่ละตัว: เรียกกฎจาก borrowRules.ts ได้ array ใหม่ → setItems → saveItems
//   - ส่งฟังก์ชันลงไปทาง props: onBorrow, onReturn, onRemove
//
// CP3 ฟอร์มและข้อความ error
//   - เพิ่ม state message แล้วแสดงด้วย <p role="alert"> เมื่อมีข้อความ
//   - เขียน handleAdd ส่งให้ <AddForm> คืน true เมื่อเพิ่มสำเร็จ
//   - ครอบด้วย try/catch คำนวณค่าใหม่ให้เสร็จก่อน แล้วค่อย set
//
// CP4 ชื่อแท็บ และซ่อนฟอร์ม
//   1. useEffect ตั้ง document.title เป็น "ว่าง 2 ชิ้น" ตามจำนวนที่ว่าง
//   2. เพิ่ม state open (เริ่มที่ true) กับปุ่ม "ซ่อนฟอร์ม" / "เปิดฟอร์ม"
//      แล้วแสดงฟอร์มด้วย {open && <AddForm ... />}
//   3. หลังเรียนช่วง F: ย้าย useEffect จากข้อ 1 ไปไว้ที่ src/hooks/useDocumentTitle.ts

// ผู้ยืมของแอปนี้ ลบ // ข้างหน้าเมื่อเริ่ม CP2
// const USER_ID = "ก้อง";
// ผู้ยืม
const USER_ID = "ก้อง";

export default function App() {
  // CP2: เก็บรายการอุปกรณ์ด้วย useState
  const [items, setItems] = useState<Equipment[]>(loadItems);
  const [message, setMessage] = useState("");

  // นับจำนวนอุปกรณ์ที่ว่าง
  const available = listAvailable(items);

  // CP4 ตั้งชื่อแท็บตามจำนวนอุปกรณ์ที่ว่าง
 useDocumentTitle(`ว่าง ${available.length} ชิ้น`);

  // CP4 ควบคุมการแสดงฟอร์ม
  const [open, setOpen] = useState(true);
  // ฟังก์ชันยืม
  function handleBorrow(id: number) {
    try {
      const next = borrowItem(items, id, USER_ID);
      setItems(next);
      saveItems(next);
      setMessage("");
    } catch (error) {
      setMessage((error as Error).message);
    }
  }

  // ฟังก์ชันคืน
  function handleReturn(id: number) {
    try {
      const next = returnItem(items, id);
      setItems(next);
      saveItems(next);
      setMessage("");
    } catch (error) {
      setMessage((error as Error).message);
    }
  }

  // ฟังก์ชันลบ
  function handleRemove(id: number) {
    try {
      const next = removeItem(items, id);
      setItems(next);
      saveItems(next);
      setMessage("");
    } catch (error) {
      setMessage((error as Error).message);
    }
  }

  // CP3 ฟังก์ชันเพิ่มอุปกรณ์
  function handleAdd(name: string): boolean {
    try {
      const next = addItem(items, name);

      setItems(next);
      saveItems(next);
      setMessage("");

      return true;
    } catch (error) {
      setMessage((error as Error).message);
      return false;
    }
  }
  return (
    <main>
      <h1>ระบบยืม-คืนอุปกรณ์</h1>

      {message && <p role="alert">{message}</p>}

      {/* CP4 ปุ่มซ่อนและเปิดฟอร์ม */}
      <button onClick={() => setOpen(!open)}>
        {open ? "ซ่อนฟอร์ม" : "เปิดฟอร์ม"}
      </button>

      {/* แสดงฟอร์มเมื่อ open เป็น true */}
      {open && <AddForm onAdd={handleAdd} />}

      <EquipmentList
        items={items}
        onBorrow={handleBorrow}
        onReturn={handleReturn}
        onRemove={handleRemove}
      />

      <p>
        มีอุปกรณ์ {items.length} รายการ · ว่าง {available.length}
      </p>
    </main>
  );
}