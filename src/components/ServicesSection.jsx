import React, { useState, useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  SERVICES,
  SERVICE_CATEGORIES,
  LAPTOP_RENTAL_CONFIG,
  formatRupiah,
  buildWhatsAppUrl,
} from '../data/siteData';
import { CuteIllustration } from './CuteIllustrations';
import './ServicesSection.css';

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

function parseMinutes(timeStr) {
  if (!timeStr || !timeStr.includes(':')) return null;
  const [h, m] = timeStr.split(':').map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return null;
  return h * 60 + m;
}

function formatTimeDot(timeStr) {
  return (timeStr || '').replace(':', '.');
}

function formatDateId(dateStr) {
  if (!dateStr) return '';
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

export default function ServicesSection({ initialServiceId, onClearInitialService }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedService, setSelectedService] = useState(null);
  const [copied, setCopied] = useState(false);
  const trackRef = useRef(null);

  // Common form states
  const [customerName, setCustomerName] = useState('');
  const [deadlineOrDate, setDeadlineOrDate] = useState('');
  const [notes, setNotes] = useState('');

  // Standard service option states
  const [chosenOptions, setChosenOptions] = useState([]);

  // Laptop rental specific states
  const [rentalType, setRentalType] = useState('per_jam'); // 'per_jam' | 'per_hari'
  const [rentalDays, setRentalDays] = useState(1);
  const [startTime, setStartTime] = useState('07:00');
  const [endTime, setEndTime] = useState('10:00');
  const [dailyTimeSlot, setDailyTimeSlot] = useState('07.00 - 10.00');

  const openServiceModal = (service) => {
    setSelectedService(service);
    setCopied(false);
    setNotes('');
    setDeadlineOrDate('');
    if (service.isLaptopRental) {
      setRentalType('per_jam');
      setRentalDays(1);
      setStartTime('07:00');
      setEndTime('10:00');
      setDailyTimeSlot('07.00 - 10.00');
    } else if (service.options && service.options.length > 0) {
      setChosenOptions([service.options[0]]);
    } else {
      setChosenOptions([]);
    }
  };

  useEffect(() => {
    if (initialServiceId) {
      const target = SERVICES.find((s) => s.id === initialServiceId);
      if (target) openServiceModal(target);
      if (onClearInitialService) onClearInitialService();
    }
  }, [initialServiceId, onClearInitialService]);

  useEffect(() => {
    if (!selectedService) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedService(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedService]);

  const filteredServices = useMemo(() => {
    if (activeCategory === 'all') return SERVICES;
    return SERVICES.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  }, [activeCategory]);

  const scrollCarousel = (direction) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({
      left: direction * 220,
      behavior: 'smooth',
    });
  };

  // Laptop calculation
  const laptopCalc = useMemo(() => {
    if (rentalType === 'per_hari') {
      const days = Math.max(1, Number(rentalDays) || 1);
      const total = days * LAPTOP_RENTAL_CONFIG.dailyRate;
      return {
        valid: true,
        hours: null,
        days,
        total,
        summaryText: `${days} hari (${formatRupiah(LAPTOP_RENTAL_CONFIG.dailyRate)}/hari)`,
      };
    }

    const startMin = parseMinutes(startTime);
    const endMin = parseMinutes(endTime);
    if (startMin === null || endMin === null || endMin <= startMin) {
      return {
        valid: false,
        hours: 0,
        days: null,
        total: 0,
        summaryText: 'Jam selesai harus lebih besar dari jam mulai',
      };
    }
    const diffHours = (endMin - startMin) / 60;
    const roundedHours = Number.isInteger(diffHours)
      ? diffHours
      : Number(diffHours.toFixed(1));
    const total = Math.round(diffHours * LAPTOP_RENTAL_CONFIG.hourlyRate);
    return {
      valid: true,
      hours: roundedHours,
      days: null,
      total,
      summaryText: `${roundedHours} jam × ${formatRupiah(LAPTOP_RENTAL_CONFIG.hourlyRate)}/jam`,
    };
  }, [rentalType, rentalDays, startTime, endTime]);

  const toggleOption = (option) => {
    if (!selectedService) return;
    if (selectedService.multiSelect) {
      setChosenOptions((prev) =>
        prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option]
      );
    } else {
      setChosenOptions([option]);
    }
  };

  // Build WhatsApp message dynamically
  const whatsappMessage = useMemo(() => {
    if (!selectedService) return '';

    const greeting = customerName.trim()
      ? `Halo Kak Ayu, perkenalkan saya ${customerName.trim()}. Saya mau order jasa *${selectedService.title}*:`
      : `Halo Kak Ayu, saya mau order jasa *${selectedService.title}*:`;

    const lines = [greeting];

    if (selectedService.isLaptopRental) {
      if (rentalType === 'per_hari') {
        const days = Math.max(1, Number(rentalDays) || 1);
        const jamText =
          dailyTimeSlot === 'custom'
            ? `${formatTimeDot(startTime)} - ${formatTimeDot(endTime)}`
            : dailyTimeSlot;
        lines.push(`• Paket: ${days} Hari (${formatRupiah(LAPTOP_RENTAL_CONFIG.dailyRate)}/hari)`);
        lines.push(`• Jam: ${jamText}`);
        if (deadlineOrDate) lines.push(`• Tanggal: ${formatDateId(deadlineOrDate)}`);
        lines.push(`• Estimasi Biaya: ${formatRupiah(laptopCalc.total)}`);
      } else {
        const jamRange = `${formatTimeDot(startTime)} - ${formatTimeDot(endTime)}`;
        lines.push(
          `• Paket: Per Jam (${laptopCalc.valid ? `${laptopCalc.hours} jam` : 'custom'})`
        );
        lines.push(`• Jam: ${jamRange}`);
        if (deadlineOrDate) lines.push(`• Tanggal: ${formatDateId(deadlineOrDate)}`);
        if (laptopCalc.valid) {
          lines.push(
            `• Estimasi Biaya: ${formatRupiah(laptopCalc.total)} (${formatRupiah(
              LAPTOP_RENTAL_CONFIG.hourlyRate
            )}/jam)`
          );
        }
      }
    } else {
      if (chosenOptions.length > 0) {
        lines.push(`• Pilihan: ${chosenOptions.join(', ')}`);
      }
      if (deadlineOrDate) {
        lines.push(`• Deadline / Tanggal: ${formatDateId(deadlineOrDate)}`);
      }
    }

    if (notes.trim()) {
      lines.push(`• Catatan: ${notes.trim()}`);
    }

    lines.push('');
    lines.push(
      selectedService.isLaptopRental
        ? 'Apakah laptopnya masih tersedia di jadwal tersebut? Terima kasih!'
        : 'Boleh info estimasi biaya & proses pengerjaannya ya Kak. Terima kasih!'
    );

    return lines.join('\n');
  }, [
    selectedService,
    customerName,
    rentalType,
    rentalDays,
    dailyTimeSlot,
    startTime,
    endTime,
    deadlineOrDate,
    laptopCalc,
    chosenOptions,
    notes,
  ]);

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handlePresetClick = (preset) => {
    setStartTime(preset.start);
    setEndTime(preset.end);
    setDailyTimeSlot(preset.label);
  };

  const canSubmit = !selectedService?.isLaptopRental || laptopCalc.valid;

  return (
    <section className="services-section" id="open-jasa">
      {/* Category filter tabs */}
      <div className="services-tabs" role="tablist" aria-label="Kategori jasa">
        {SERVICE_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={activeCategory === cat.id}
            className={`services-tab ${activeCategory === cat.id ? 'is-active' : ''}`}
            onClick={() => setActiveCategory(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Services horizontal carousel */}
      <div className="carousel-wrapper">
        <div className="services-carousel" ref={trackRef}>
          {filteredServices.map((service) => (
            <button
              key={service.id}
              type="button"
              className={`service-card service-card--${service.theme}`}
              onClick={() => openServiceModal(service)}
            >
              <div className={`service-card__stage stage--${service.theme}`}>
                <span className="service-card__badge">{service.badge}</span>
                <CuteIllustration type={service.iconType} className="service-card__svg" />
              </div>

              <div className="service-card__body">
                <span className={`service-card__kicker kicker--${service.theme}`}>
                  {service.kicker}
                </span>
                <h3 className="service-card__title">{service.title}</h3>
                <p className="service-card__desc">{service.shortDesc}</p>
              </div>

              <div className="service-card__footer">
                <span className={`service-card__cta cta--${service.theme}`}>
                  {service.isLaptopRental ? 'Atur Jam / Hari' : 'Pesan via WA'} →
                </span>
              </div>
            </button>
          ))}
        </div>

        <div className="carousel-controls">
          <button
            type="button"
            className="carousel-arrow"
            onClick={() => scrollCarousel(-1)}
            aria-label="Geser ke kiri"
          >
            ‹
          </button>
          <span className="carousel-hint">Geser ke samping ({filteredServices.length} jasa) 👉</span>
          <button
            type="button"
            className="carousel-arrow"
            onClick={() => scrollCarousel(1)}
            aria-label="Geser ke kanan"
          >
            ›
          </button>
        </div>
      </div>

      {/* Booking / Order Modal */}
      {selectedService &&
        createPortal(
          <div
            className="order-modal-backdrop"
            onClick={() => setSelectedService(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-modal-title"
          >
          <div className="order-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="order-modal__close"
              onClick={() => setSelectedService(null)}
              aria-label="Tutup"
            >
              ✕
            </button>

            <div className="order-modal__header">
              <div className={`order-modal__art order-modal__art--${selectedService.theme}`}>
                <CuteIllustration type={selectedService.iconType} className="order-modal__svg" />
              </div>
              <div>
                <span className="order-modal__eyebrow">Order via WhatsApp</span>
                <h3 id="order-modal-title" className="order-modal__title">
                  {selectedService.title}
                </h3>
                <p className="order-modal__subtitle">{selectedService.badge}</p>
              </div>
            </div>

            <div className="order-modal__content">
              {selectedService.isLaptopRental ? (
                <>
                  {/* Rental Mode */}
                  <div className="order-field">
                    <label className="order-label">Pilih Paket Sewa</label>
                    <div className="order-segmented">
                      <button
                        type="button"
                        className={`order-seg-btn ${rentalType === 'per_jam' ? 'is-active' : ''}`}
                        onClick={() => setRentalType('per_jam')}
                      >
                        <span className="seg-title">Per Jam</span>
                        <span className="seg-price">Rp 15.000 / jam</span>
                      </button>
                      <button
                        type="button"
                        className={`order-seg-btn ${rentalType === 'per_hari' ? 'is-active' : ''}`}
                        onClick={() => setRentalType('per_hari')}
                      >
                        <span className="seg-title">Sehari (Harian)</span>
                        <span className="seg-price">Rp 200.000 / hari</span>
                      </button>
                    </div>
                  </div>

                  {/* Duration in days for daily rental */}
                  {rentalType === 'per_hari' && (
                    <div className="order-field">
                      <label className="order-label">Jumlah Hari</label>
                      <div className="order-chips">
                        {[1, 2, 3].map((d) => (
                          <button
                            key={d}
                            type="button"
                            className={`order-chip ${Number(rentalDays) === d ? 'is-active' : ''}`}
                            onClick={() => setRentalDays(d)}
                          >
                            {d} Hari ({formatRupiah(d * LAPTOP_RENTAL_CONFIG.dailyRate)})
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Quick Time Presets */}
                  <div className="order-field">
                    <label className="order-label">
                      {rentalType === 'per_jam' ? 'Pilih Slot Jam' : 'Jam Pakai / Ambil'}
                    </label>
                    <div className="order-chips">
                      {LAPTOP_RENTAL_CONFIG.timePresets.map((preset) => {
                        const isSelected =
                          rentalType === 'per_jam'
                            ? startTime === preset.start && endTime === preset.end
                            : dailyTimeSlot === preset.label;
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            className={`order-chip ${isSelected ? 'is-active' : ''}`}
                            onClick={() => handlePresetClick(preset)}
                          >
                            {preset.label}
                          </button>
                        );
                      })}
                      {rentalType === 'per_hari' && (
                        <>
                          <button
                            type="button"
                            className={`order-chip ${
                              dailyTimeSlot === 'Full Day' ? 'is-active' : ''
                            }`}
                            onClick={() => setDailyTimeSlot('Full Day')}
                          >
                            Full Day
                          </button>
                          <button
                            type="button"
                            className={`order-chip ${
                              dailyTimeSlot === 'custom' ? 'is-active' : ''
                            }`}
                            onClick={() => setDailyTimeSlot('custom')}
                          >
                            Jam Custom
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Custom start / end time */}
                  {(rentalType === 'per_jam' || dailyTimeSlot === 'custom') && (
                    <div className="order-time-row">
                      <div className="order-field">
                        <label className="order-label" htmlFor="jam-mulai">
                          Jam Mulai
                        </label>
                        <input
                          id="jam-mulai"
                          type="time"
                          className="order-input"
                          value={startTime}
                          onChange={(e) => setStartTime(e.target.value)}
                        />
                      </div>
                      <div className="order-field">
                        <label className="order-label" htmlFor="jam-selesai">
                          Jam Selesai
                        </label>
                        <input
                          id="jam-selesai"
                          type="time"
                          className="order-input"
                          value={endTime}
                          onChange={(e) => setEndTime(e.target.value)}
                        />
                      </div>
                    </div>
                  )}

                  {/* Price Estimate Banner */}
                  <div className={`order-estimate ${!laptopCalc.valid ? 'is-error' : ''}`}>
                    <div>
                      <span className="estimate-label">Estimasi Total</span>
                      <span className="estimate-detail">{laptopCalc.summaryText}</span>
                    </div>
                    <strong className="estimate-price">
                      {laptopCalc.valid ? formatRupiah(laptopCalc.total) : '—'}
                    </strong>
                  </div>
                </>
              ) : (
                selectedService.options &&
                selectedService.options.length > 0 && (
                  <div className="order-field">
                    <label className="order-label">
                      {selectedService.optionsLabel || 'Pilih Opsi'}
                      {selectedService.multiSelect ? ' (bisa pilih lebih dari 1)' : ''}
                    </label>
                    <div className="order-chips">
                      {selectedService.options.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          className={`order-chip ${
                            chosenOptions.includes(opt) ? 'is-active' : ''
                          }`}
                          onClick={() => toggleOption(opt)}
                        >
                          {chosenOptions.includes(opt) ? '✓ ' : ''}
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                )
              )}

              {/* Name & Date */}
              <div className="order-time-row">
                <div className="order-field">
                  <label className="order-label" htmlFor="order-name">
                    Nama (opsional)
                  </label>
                  <input
                    id="order-name"
                    type="text"
                    className="order-input"
                    placeholder="Nama kamu"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                  />
                </div>
                <div className="order-field">
                  <label className="order-label" htmlFor="order-date">
                    {selectedService.isLaptopRental ? 'Tanggal Sewa' : 'Deadline'}
                  </label>
                  <input
                    id="order-date"
                    type="date"
                    className="order-input"
                    value={deadlineOrDate}
                    onChange={(e) => setDeadlineOrDate(e.target.value)}
                  />
                </div>
              </div>

              {/* Notes */}
              <div className="order-field">
                <label className="order-label" htmlFor="order-notes">
                  Catatan Tambahan
                </label>
                <textarea
                  id="order-notes"
                  rows="2"
                  className="order-textarea"
                  placeholder={
                    selectedService.isLaptopRental
                      ? 'Contoh: Butuh aplikasi Office / Figma, ambil di area kampus...'
                      : selectedService.notePlaceholder || 'Tulis detail kebutuhanmu...'
                  }
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

              {/* Live WhatsApp Message Preview */}
              <div className="order-preview">
                <div className="order-preview__head">
                  <span>Preview Pesan WhatsApp</span>
                  <button
                    type="button"
                    className="order-copy-btn"
                    onClick={handleCopyMessage}
                  >
                    {copied ? 'Tersalin ✓' : 'Salin'}
                  </button>
                </div>
                <pre className="order-preview__text">{whatsappMessage}</pre>
              </div>
            </div>

            <div className="order-modal__actions">
              {canSubmit ? (
                <a
                  href={buildWhatsAppUrl(whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="order-wa-btn"
                >
                  <WhatsAppIcon />
                  <span>Lanjut ke WhatsApp</span>
                </a>
              ) : (
                <button type="button" className="order-wa-btn is-disabled" disabled>
                  <WhatsAppIcon />
                  <span>Atur Jam Terlebih Dahulu</span>
                </button>
              )}
            </div>
          </div>
        </div>,
          document.body
        )}
    </section>
  );
}
