import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Plug, FolderOpen, HeartHandshake, Copy, ExternalLink, RefreshCw, CircleHelp, Sparkles, CheckCircle2 } from 'lucide-react';

const LINKS = {
  primaryProxy: 'tg://proxy?server=95.81.95.169&port=443&secret=4f03519167befee3339f10126b932324',
  backupProxy: 'tg://proxy?server=95.81.95.169&port=443&secret=dd4f03519167befee3339f10126b932324',
  folder: 'https://t.me/addlist/E4EK3fxhTY9lNjdi',
  supportCard: '2200150969326195',
  channel: 'https://t.me/SINAGOGA_PROXY',
};

const steps = [
  {
    title: 'Подключить основной',
    text: 'Начните с основного A CUP PROXY. Для большинства пользователей этого достаточно.',
  },
  {
    title: 'Добавить папку',
    text: 'Папка собирает всё важное в одном месте и ставит основной канал первым внутри вкладки.',
  },
  {
    title: 'Подключить резервный',
    text: 'Если у вашего провайдера бывают лаги или обрывы, используйте резервный анти-DPI вариант.',
  },
];

const faq = [
  {
    q: 'Зачем нужен резервный прокси?',
    a: 'У части провайдеров основной маршрут может работать медленнее. Резервный вариант помогает в сетях с более жёсткой фильтрацией.',
  },
  {
    q: 'Что делать, если Telegram всё равно тормозит?',
    a: 'Выключите прокси, полностью закройте Telegram, откройте его снова и подключите резервный вариант.',
  },
  {
    q: 'Как поддержать проект?',
    a: 'Проект работает бесплатно. Поддержать можно картой или через Stars в Telegram-канале.',
  },
];

function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

function ActionButton({ icon: Icon, title, subtitle, onClick, secondary = false }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'w-full rounded-2xl border p-4 text-left transition duration-200',
        secondary
          ? 'border-black/10 bg-white/70 hover:bg-white'
          : 'border-black/10 bg-black text-white hover:opacity-95'
      )}
    >
      <div className="flex items-start gap-3">
        <div className={cn('mt-0.5 rounded-2xl p-2', secondary ? 'bg-black/5' : 'bg-white/10')}>
          <Icon className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <div className="text-base font-semibold leading-tight">{title}</div>
          <div className={cn('mt-1 text-sm', secondary ? 'text-black/60' : 'text-white/75')}>
            {subtitle}
          </div>
        </div>
      </div>
    </button>
  );
}

function UtilityButton({ icon: Icon, label, onClick }) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/80 px-3 py-2 text-sm font-medium text-black/75 transition hover:bg-white"
    >
      <Icon className="h-4 w-4" />
      {label}
    </button>
  );
}

export default function ACupProxyMiniApp() {
  const [copied, setCopied] = useState('');
  const [telegramReady, setTelegramReady] = useState(false);

  useEffect(() => {
    const tg = window.Telegram?.WebApp;
    if (tg) {
      tg.ready();
      tg.expand();
      setTelegramReady(true);
    }
  }, []);

  const meta = useMemo(
    () => [
      { label: 'Проект', value: 'A CUP PROXY' },
      { label: 'Формат', value: 'Mini App' },
      { label: 'Доступ', value: 'Бесплатно' },
    ],
    []
  );

  const launchLink = (url) => {
    window.location.href = url;
  };

  const copyText = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      setTimeout(() => setCopied(''), 1600);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f5f2] text-black">
      <div className="mx-auto max-w-md px-4 pb-10 pt-4">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="rounded-[28px] border border-black/10 bg-white/80 p-5 shadow-sm backdrop-blur"
        >
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-2 rounded-full bg-black px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white">
              <Shield className="h-3.5 w-3.5" />
              A CUP PROXY
            </div>
            <div className="rounded-full border border-black/10 bg-white px-3 py-1 text-xs text-black/55">
              {telegramReady ? 'Telegram WebApp' : 'Web Preview'}
            </div>
          </div>

          <div className="mt-5">
            <div className="text-3xl font-semibold leading-none tracking-tight">Быстрый доступ к Telegram</div>
            <div className="mt-3 max-w-sm text-sm leading-6 text-black/65">
              Основной и резервный прокси, папка проекта, канал и поддержка — всё в одном месте.
            </div>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-2">
            {meta.map((item) => (
              <div key={item.label} className="rounded-2xl border border-black/10 bg-[#fafaf7] p-3">
                <div className="text-[11px] uppercase tracking-[0.14em] text-black/40">{item.label}</div>
                <div className="mt-1 text-sm font-medium">{item.value}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.05 }}
          className="mt-4 grid gap-3"
        >
          <ActionButton
            icon={Plug}
            title="Подключить основной"
            subtitle="Стандартный маршрут для большинства пользователей"
            onClick={() => launchLink(LINKS.primaryProxy)}
          />
          <ActionButton
            icon={RefreshCw}
            title="Подключить резервный"
            subtitle="Анти-DPI вариант для проблемных сетей и провайдеров"
            onClick={() => launchLink(LINKS.backupProxy)}
            secondary
          />
          <ActionButton
            icon={FolderOpen}
            title="Добавить папку"
            subtitle="Канал и основные точки входа в отдельной вкладке"
            onClick={() => launchLink(LINKS.folder)}
            secondary
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.1 }}
          className="mt-4 rounded-[28px] border border-black/10 bg-white/80 p-5 shadow-sm"
        >
          <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-black/45">
            <Sparkles className="h-4 w-4" />
            Быстрый старт
          </div>
          <div className="mt-4 grid gap-3">
            {steps.map((step, index) => (
              <div key={step.title} className="rounded-2xl border border-black/10 bg-[#fafaf7] p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-black text-sm font-semibold text-white">
                    {index + 1}
                  </div>
                  <div className="text-base font-semibold">{step.title}</div>
                </div>
                <div className="mt-3 text-sm leading-6 text-black/65">{step.text}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.15 }}
          className="mt-4 rounded-[28px] border border-black/10 bg-white/80 p-5 shadow-sm"
        >
          <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-black/45">
            <CircleHelp className="h-4 w-4" />
            Инструменты
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <UtilityButton icon={Copy} label={copied === 'primary' ? 'Скопировано' : 'Скопировать основной'} onClick={() => copyText('primary', LINKS.primaryProxy)} />
            <UtilityButton icon={Copy} label={copied === 'backup' ? 'Скопировано' : 'Скопировать резервный'} onClick={() => copyText('backup', LINKS.backupProxy)} />
            <UtilityButton icon={Copy} label={copied === 'folder' ? 'Скопировано' : 'Скопировать папку'} onClick={() => copyText('folder', LINKS.folder)} />
            <UtilityButton icon={ExternalLink} label="Открыть канал" onClick={() => launchLink(LINKS.channel)} />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.2 }}
          className="mt-4 rounded-[28px] border border-black/10 bg-black p-5 text-white shadow-sm"
        >
          <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-white/60">
            <HeartHandshake className="h-4 w-4" />
            Поддержка проекта
          </div>
          <div className="mt-3 text-2xl font-semibold tracking-tight">A CUP PROXY работает бесплатно</div>
          <div className="mt-3 text-sm leading-6 text-white/70">
            Серверы, поддержка и развитие проекта требуют постоянных расходов. Если проект полезен — поддержите его любой суммой.
          </div>
          <div className="mt-4 rounded-2xl bg-white/10 p-4">
            <div className="text-xs uppercase tracking-[0.16em] text-white/50">Карта для поддержки</div>
            <div className="mt-2 text-xl font-semibold">{LINKS.supportCard}</div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <UtilityButton icon={Copy} label={copied === 'card' ? 'Скопировано' : 'Скопировать карту'} onClick={() => copyText('card', LINKS.supportCard)} />
            <UtilityButton icon={ExternalLink} label="Открыть канал" onClick={() => launchLink(LINKS.channel)} />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.25 }}
          className="mt-4 rounded-[28px] border border-black/10 bg-white/80 p-5 shadow-sm"
        >
          <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-black/45">
            <CheckCircle2 className="h-4 w-4" />
            FAQ
          </div>
          <div className="mt-4 grid gap-3">
            {faq.map((item) => (
              <div key={item.q} className="rounded-2xl border border-black/10 bg-[#fafaf7] p-4">
                <div className="text-sm font-semibold">{item.q}</div>
                <div className="mt-2 text-sm leading-6 text-black/65">{item.a}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
