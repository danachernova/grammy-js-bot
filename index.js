require('dotenv').config();
const { Bot, GrammyError, HttpError, Keyboard, InlineKeyboard, InputFile} = require('grammy');
const { hydrate } = require('@grammyjs/hydrate')

const bot = new Bot(process.env.BOT_API_KEY);
bot.use(hydrate())

//Список команд
bot.api.setMyCommands([
  {
    command: 'start', description: 'Запуск бота'
   }
])
// Старт

bot.command('start', async (ctx) => {
  await ctx.react('🎉')
  await ctx.reply('Ты активировал <span class="tg-spoiler"><b>секретную открытку</b></span>, предназначенную только для одного человека.\n' +
    '\n' +
    'Имя именинника: <a href="t.me/omuteqq">Ваня</a> \n' +
    'Цель: принять поздравление, которое приготовили с любовью 💛\n' +
    '\n' +
    'Введи команду /open, если готов узнать, что внутри твоей открытки!', {
    // reply_parameters: {
    //   message_id: ctx.msg.message_id ,
    // },
    parse_mode: 'HTML',
    disable_web_page_preview: true,
  });
})


//Распоковать открытку
bot.command('open', async (ctx) => {
  // const moodKeyboard = new Keyboard().text('Хорошо').row().text('Норм').row().text('Стрем')
  //   .resized()
  const labels = ['Да, показывай! 💛', 'Я всегда готов 😏']
  const rows = labels.map((label) => {
    return [
      Keyboard.text(label)
    ]
  })

  const openKeyboard = Keyboard.from(rows).resized()
    .placeholder('Ну что, готов?')

  await ctx.reply('<b><i>Открытка загружается…</i></b>\n' +
    '\n' +
    '<i>Распаковываем эмоции… добавляем доброту… немного тёплых слов…</i>\n' +
    '\n' +
    'Готов? ✨', {
    reply_markup: openKeyboard,
    parse_mode: 'HTML',
  })
})
bot.hears(['Да, показывай! 💛', 'Я всегда готов 😏'], async (ctx) => {

  const continueKeyboard = new InlineKeyboard().text('Узнать 💫', 'continue')

  await ctx.replyWithPhoto(
    new InputFile('start.jpg'),
    {
      caption:
        '<b>Ванечка, с днём рождения! 💛</b>\n' +
        '\n' +
        'Поздравляю тебя с 20-летием!\n' +
        '\n' +
        'Для меня ты невероятный человек, интересная личность с множеством качеств, которыми я восхищаюсь! 🥺',
      parse_mode: 'HTML',
      reply_markup: { remove_keyboard: true },
    }
  )

  await ctx.reply('Как думаешь, какие качества я в тебе больше всего ценю? ✨', {
    reply_markup: continueKeyboard
  })
})

// Напоминания

const menuKeyboard = new InlineKeyboard()
  .text('пожелание', 'wish1')
  .text('напоминание', 'wish2')
  .text('комплимент', 'wish3')

const backKeyboard = new InlineKeyboard()
  .text('< еще', 'back')

bot.command('remind', async (ctx) => {
  await ctx.reply('<b>А еще я хочу, чтобы ты прочитал... </b>', {
    parse_mode: "HTML",
    reply_markup: menuKeyboard
  })

  // await ctx.reply('Вот и всё… но кто сказал, что сюрпризы закончились? 😉\n' +
  //   '<span class="tg-spoiler"><b><i>Встретимся еще в понедельник 💫</i></b></span>', {
  //   parse_mode: 'HTML'
  // })

  // await ctx.replyWithPhoto(
  //   new InputFile('hb.jpg'),
  //   {
  //     caption: 'Вот и всё… но кто сказал, что сюрпризы закончились? 😉\n' +
  //       '<span class="tg-spoiler"><b><i>Встретимся еще в понедельник 💫</i></b></span>',
  //     parse_mode: 'HTML'
  //   }
  // );

  setTimeout(async () => {
    await ctx.replyWithPhoto(
      new InputFile('hb.jpg'),
      {
        caption: 'Вот и всё… но кто сказал, что сюрпризы закончились? 😉\n' +
          '<span class="tg-spoiler"><b><i>Встретимся еще в понедельник 💫</i></b></span>',
        parse_mode: 'HTML'
      }
    )
  }, 10000)
})

bot.callbackQuery('wish1', async (ctx) => {
  await ctx.editMessageText(
    '️желаю, чтобы всё, что ты сейчас только планируешь, скоро стало твоей реальностью — спокойно, по шагам, но уверенно ✨',
    { reply_markup: backKeyboard }
  )
  await ctx.answerCallbackQuery()
})

bot.callbackQuery('wish2', async (ctx) => {
  await ctx.editMessageText(
    'тебя любят и ценят просто за то, что ты это ты!☺️',
    { reply_markup: backKeyboard }
  )
  await ctx.answerCallbackQuery()
})

bot.callbackQuery('wish3', async (ctx) => {
  await ctx.editMessageText(
    'рядом с тобой всегда уютно 💛 ты — тот человек, о котором вспоминают с теплом и улыбкой',
    { reply_markup: backKeyboard }
  )
  await ctx.answerCallbackQuery()
})

bot.callbackQuery('back', async (ctx) => {
  await ctx.editMessageText('<b>А еще я хочу, чтобы ты прочитал...</b>', {
    parse_mode: "HTML",
    reply_markup: menuKeyboard
  })
  await ctx.answerCallbackQuery()
})



//Качества

bot.callbackQuery('continue', async (ctx) => {
  await ctx.answerCallbackQuery()
  await ctx.reply(
    '<b>Может, догадываешься, какое качество точно про тебя? 😉</b>\n' +
    '<i>Я попробовала бы выбрать каждый вариант! 💛</i>\n\n' +
    'Прочитай всё, улыбнись, а потом <b>введи команду</b> 👉 <span class="tg-spoiler">/remind</span>',
    {
      parse_mode: 'HTML',
      reply_markup: new InlineKeyboard()
        .text('Доброта', 'kind').row()
        .text('Целеустремлённость', 'goal').row()
        .text('Чувство юмора', 'humor').row()
    }
  )
})

bot.on('callback_query:data', async (ctx) => {
  const data = ctx.callbackQuery.data
  await ctx.answerCallbackQuery()

  let message = ''

  switch (data) {
    case 'kind':
      message = 'Ты из тех редких людей, кто умеет слушать, поддерживать, быть рядом, искренне помогать без ожидания чего-то взамен 🥺\n\nХочу сказать, что всем твоим друзьям, в том числе и мне, безумно повезло иметь в жизни такого доброго, искреннего, заботливого и весёлого человека ✨'
      break
    case 'goal':
      message = 'Ты невероятно целеустремлённый, дисциплинированный и сильный человек, и я абсолютно уверена, что у тебя всё-всё получится! ☺️\n\nПусть рядом всегда будут люди, которые искренне в тебя верят, поддерживают и вдохновляют, а ты никогда не теряй любовь к своему делу и верность своим целям и убеждениям ✨'
      break
    case 'humor':
      message = 'Я тебе миллион раз говорила и повторю, как я обожаю с тобой разговаривать! Ты мой лучший собеседник 🫰🏻\n\nОставайся таким же позитивным, чутким, внимательным собеседником с хорошим чувством юмора! 🤍\n\nИ желаю, чтобы тебя окружали люди, которые всегда тебя выслушают и с интересом будут слушать тебя 🫂'
      break
  }

  await ctx.reply(message, { parse_mode: 'HTML' })
})


bot.catch((err) => {
  const ctx = err.ctx;
  console.error(`Error while handling update ${ctx.update.update_id}:`);
  const e = err.error;

  if(e instanceof GrammyError) {
    console.error('Error in request:', e.description)
  } else if(e instanceof HttpError){
    console.error('Could not contact Telegram', e);
  } else {
    console.error('Unknown error', e);
  }
})

bot.start();