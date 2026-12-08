import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  allocateByLargestRemainder,
  calculateBillBreakdown,
  formatRupiah,
  formatShareableSummaryText,
  validateBillInput,
} from '../src/utils/calculations.ts'

describe('Share.Bill calculations', () => {
  it('allocateByLargestRemainder membagikan nominal bulat dengan selisih nol', () => {
    const result = allocateByLargestRemainder(
      [10000 / 3, 10000 / 3, 10000 / 3],
      10000,
    )
    assert.deepEqual(result, [3334, 3333, 3333])
    assert.equal(
      result.reduce((sum, value) => sum + value, 0),
      10000,
    )
  })

  it('calculateBillBreakdown menghitung menu individu, bersama, pajak, layanan, dan diskon hingga selisih Rp0', () => {
    const result = calculateBillBreakdown({
      billName: 'Makan Siang Tim',
      members: ['Andi', 'Budi', 'Citra'],
      menuItems: [
        {
          id: 'item-1',
          name: 'Ayam Bakar',
          price: 30000,
          assignedMembers: ['Andi'],
        },
        {
          id: 'item-2',
          name: 'Nasi Goreng',
          price: 25000,
          assignedMembers: ['Budi'],
        },
        {
          id: 'item-3',
          name: 'Es Teh Pitcher',
          price: 15000,
          assignedMembers: ['Andi', 'Budi', 'Citra'],
        },
      ],
      charges: {
        taxPercent: 10,
        servicePercent: 5,
        discountType: 'nominal',
        discountValue: 5000,
      },
    })

    assert.equal(result.subtotalAmount, 70000)
    assert.equal(result.discountAmount, 5000)
    assert.equal(result.serviceAmount, 3500)
    assert.equal(result.taxAmount, 6500)
    assert.equal(result.totalAmount, 75000)
    assert.equal(result.discrepancy, 0)

    const sumMembers = result.memberBreakdowns.reduce(
      (sum, member) => sum + member.finalTotal,
      0,
    )
    assert.equal(sumMembers, result.totalAmount)
    assert.equal(result.memberBreakdowns[2].subtotal, 5000)
  })

  it('validateBillInput mendeteksi nama tagihan kosong, anggota kosong, dan harga tidak valid', () => {
    const issues = validateBillInput({
      billName: ' ',
      members: [],
      menuItems: [
        {
          id: 'bad-1',
          name: 'Teh',
          price: 0,
          assignedMembers: [],
        },
      ],
    })

    assert.equal(issues.length, 3)
    assert.deepEqual(
      issues.map((issue) => issue.field),
      ['billName', 'members', 'menuItems'],
    )
  })

  it('formatRupiah memformat angka menjadi mata uang Rupiah tanpa desimal', () => {
    const formatted = formatRupiah(25000)
    assert.match(formatted, /Rp\s?25\.000/)
  })

  it('calculateBillBreakdown mendukung diskon persentase dengan selisih Rp0', () => {
    const result = calculateBillBreakdown({
      billName: 'Diskon Persen',
      members: ['Andi', 'Budi'],
      menuItems: [
        {
          id: 'p-1',
          name: 'Paket Makan',
          price: 50000,
          assignedMembers: ['Andi', 'Budi'],
        },
      ],
      charges: {
        taxPercent: 0,
        servicePercent: 0,
        discountType: 'percent',
        discountValue: 10,
      },
    })

    assert.equal(result.subtotalAmount, 50000)
    assert.equal(result.discountAmount, 5000)
    assert.equal(result.totalAmount, 45000)
    assert.equal(result.discrepancy, 0)
  })

  it('calculateBillBreakdown membatasi diskon nominal agar tidak melebihi subtotal', () => {
    const result = calculateBillBreakdown({
      billName: 'Diskon Maksimal',
      members: ['Andi', 'Budi'],
      menuItems: [
        {
          id: 'm-1',
          name: 'Kopi',
          price: 20000,
          assignedMembers: ['Andi', 'Budi'],
        },
      ],
      charges: {
        taxPercent: 0,
        servicePercent: 0,
        discountType: 'nominal',
        discountValue: 50000,
      },
    })

    assert.equal(result.discountAmount, 20000)
    assert.equal(result.totalAmount, 0)
    assert.equal(result.discrepancy, 0)
  })

  it('calculateBillBreakdown menangani anggota tanpa pesanan dengan finalTotal Rp0', () => {
    const result = calculateBillBreakdown({
      billName: 'Anggota Tanpa Pesanan',
      members: ['Andi', 'Budi'],
      menuItems: [
        {
          id: 'o-1',
          name: 'Sate',
          price: 25000,
          assignedMembers: ['Andi'],
        },
      ],
    })

    assert.equal(result.activeMemberCount, 1)
    assert.equal(result.discrepancy, 0)
    assert.equal(result.memberBreakdowns[0].hasOrders, true)
    assert.equal(result.memberBreakdowns[0].finalTotal, 25000)
    assert.equal(result.memberBreakdowns[1].hasOrders, false)
    assert.equal(result.memberBreakdowns[1].finalTotal, 0)
  })

  it('formatShareableSummaryText menyertakan sesi, rincian patungan, catatan, dan verifikasi selisih Rp0', () => {
    const breakdown = calculateBillBreakdown({
      billName: 'Nongkrong Sore',
      billDate: '2026-12-06',
      billNote: 'Transfer ke Andi',
      members: ['Andi', 'Budi'],
      menuItems: [
        {
          id: 's-1',
          name: 'Kentang Goreng',
          price: 20000,
          assignedMembers: ['Andi', 'Budi'],
        },
      ],
    })

    const summary = formatShareableSummaryText(breakdown)
    assert.match(summary, /Nongkrong Sore/)
    assert.match(summary, /2026-12-06/)
    assert.match(summary, /Transfer ke Andi/)
    assert.match(summary, /Patungan 1\/2/)
    assert.match(summary, /Selisih Rp0/)
  })
})
