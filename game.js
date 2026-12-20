(() =>  {
    const canvas = document.getElementById('game'), ctx = canvas.getContext('2d'), $ = id => document.getElementById(id), W = canvas.width, H = canvas.height;
    let score = 0, lives = 3, wave = 1, best = Number(localStorage.getItem('galaxyBest') || 0), running = false, paused = false, gameOver = false, soundOn = true, frame = 0, spawnTick = 0, bossSpawned = false, keys =  {
    }, touch =  {
        left: false, right: false, fire: false
    };
    let player, enemies = [], bullets = [], enemyBullets = [], stars = [], particles = [], powerups = [], boss = null, fireCooldown = 0, invulnerable = 0;
    $('best').textContent = best;
    for (let i = 0; i < 130; i++)stars.push( {
        x: Math.random() * W, y: Math.random() * H, z: Math.random() * 2 + 0.4
    });
    // Web Audio synthesized soundtrack and effects (no external audio files)
    let audioCtx = null, musicTimer = null, musicStep = 0;
    function audio()  {
        if (!audioCtx)  {
            const AC = window.AudioContext || window.webkitAudioContext; if (AC) audioCtx = new AC()
        }
        if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume(); return audioCtx
    }
    function tone(freq, duration = .12, type = 'sine', volume = .04, slide = 0)  {
        if (!soundOn) return; const a = audio(); if (!a) return; const o = a.createOscillator(), g = a.createGain(); o.type = type; o.frequency.setValueAtTime(freq, a.currentTime); if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), a.currentTime + duration); g.gain.setValueAtTime(volume, a.currentTime); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + duration); o.connect(g); g.connect(a.destination); o.start(); o.stop(a.currentTime + duration)
    }
    function noise(duration = .22, volume = .07)  {
        if (!soundOn) return; const a = audio(); if (!a) return; const n = Math.floor(a.sampleRate * duration), buffer = a.createBuffer(1, n, a.sampleRate), d = buffer.getChannelData(0); for (let i = 0; i < n; i++)d[i] = (Math.random() * 2 - 1) * (1 - i / n); const src = a.createBufferSource(), g = a.createGain(); src.buffer = buffer; g.gain.value = volume; src.connect(g); g.connect(a.destination); src.start()
    }
    function startMusic()  {
        if (!soundOn || musicTimer) return; audio(); const notes = [110, 164.81, 220, 164.81, 130.81, 196, 261.63, 196, 146.83, 220, 293.66, 220, 130.81, 196, 246.94, 196]; musicTimer = setInterval(() =>  {
            if (!running || paused || !soundOn) return; const f = notes[musicStep++ % notes.length]; tone(f, .28, 'triangle', .018); if (musicStep % 4 === 0) tone(f * 2, .18, 'sine', .009)
        }, 190)
    }
    function stopMusic()  {
        if (musicTimer)  {
            clearInterval(musicTimer); musicTimer = null
        }
    }
    function laserSound()  {
        tone(620, .09, 'sawtooth', .025, -380)
    }
    function explosionSound()  {
        noise(.28, .09); tone(95, .25, 'sawtooth', .045, -55)
    }
    function villainSound()  {
        tone(180, .18, 'square', .035, -90); tone(440, .12, 'triangle', .02, 180)
    }
    function victorySound()  {
        [440, 554, 659, 880].forEach((f, i) => setTimeout(() => tone(f, .3, 'triangle', .04), i * 100))
    }
    function updateHud()  {
        $('score').textContent = score; $('best').textContent = best; $('lives').textContent = lives; $('wave').textContent = wave
    }
    function reset()  {
        score = 0; lives = 3; wave = 1; frame = 0; spawnTick = 0; bossSpawned = false; enemies = []; bullets = []; enemyBullets = []; particles = []; powerups = []; boss = null; fireCooldown = 0; invulnerable = 0; player =  {
            x: W / 2, y: H - 75, w: 38, h: 48, speed: 6, rapid: 0, shield: 0
        }; gameOver = false; paused = false; running = true; $('startOverlay').classList.add('hidden'); $('endOverlay').classList.add('hidden'); $('pauseBtn').textContent = 'Ⅱ PAUSE'; updateHud(); audio(); startMusic()
    }
    function spawnEnemy()  {
        const r = Math.random(), type = r < .17 ? 'hunter' : r < .31 ? 'phantom' : r < .44 ? 'sniper' : r < .62 ? 'fast' : r < .8 ? 'tank' : 'normal'; const specs =  {
            normal: [19, 1.5, 1, 10, '#ff537d'], fast: [14, 2.8, 1, 15, '#ffb347'], tank: [27, .9, 4, 25, '#b56cff'], hunter: [21, 2.0, 3, 35, '#ff375f'], phantom: [18, 1.7, 2, 40, '#6d8cff'], sniper: [20, 1.1, 2, 45, '#ff4df0']
        }; const [radius, speed, hp, points, color] = specs[type]; enemies.push( {
            x: 35 + Math.random() * (W - 70), y: -35, r: radius, speed: speed + wave * .08, hp, maxHp: hp, points, color, type, phase: Math.random() * 6, shoot: 70 + Math.random() * 80
        })
    }
    function spawnBoss()  {
        boss =  {
            x: W / 2, y: 95, r: 55, hp: 35 + wave * 8, maxHp: 35 + wave * 8, dir: 1, shoot: 45
        }; bossSpawned = true; villainSound()
    }
    function shoot()  {
        if (fireCooldown > 0) return; const rapid = player.rapid > 0; bullets.push( {
            x: player.x, y: player.y - 25, vx: 0, vy: -9, r: 4
        }); if (rapid)  {
            bullets.push( {
                x: player.x - 13, y: player.y - 15, vx: -1.2, vy: -8.5, r: 3
            },  {
                x: player.x + 13, y: player.y - 15, vx: 1.2, vy: -8.5, r: 3
            })
        }
        fireCooldown = rapid ? 7 : 14; laserSound()
    }
    function enemyShoot(e)  {
        const dx = player.x - e.x, dy = player.y - e.y, len = Math.hypot(dx, dy) || 1, speed = e.type === 'sniper' ? 4.4 : 3.1; enemyBullets.push( {
            x: e.x, y: e.y + e.r, vx: dx / len * speed, vy: dy / len * speed, r: e.type === 'sniper' ? 6 : 4, color: e.color
        }); villainSound()
    }
    function burst(x, y, color, count = 12)  {
        for (let i = 0; i < count; i++)  {
            const a = Math.random() * Math.PI * 2, s = Math.random() * 4 + 1; particles.push( {
                x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 25 + Math.random() * 20, color, r: Math.random() * 3 + 1
            })
        }
    }
    function hitPlayer()  {
        if (invulnerable > 0 || player.shield > 0)  {
            if (player.shield > 0) player.shield--; return
        }
        lives--; invulnerable = 90; explosionSound(); burst(player.x, player.y, '#ff5577', 22); updateHud(); if (lives <= 0) finish(false)
    }
    function finish(win)  {
        running = false; gameOver = true; stopMusic(); if (win) victorySound(); $('endTitle').textContent = win ? 'GALAXY SAVED!' : 'GAME OVER'; $('endText').textContent = `Final score: ${score} · Wave reached: ${wave}`; $('endOverlay').classList.remove('hidden')
    }
    function damageEnemy(e, damage = 1)  {
        e.hp -= damage; if (e.hp <= 0)  {
            score += e.points; burst(e.x, e.y, e.color, 18); explosionSound(); if (Math.random() < .13) powerups.push( {
                x: e.x, y: e.y, type: Math.random() < .5 ? 'rapid' : 'shield', vy: 2
            }); updateHud(); return true
        }
        return false
    }
    function update()  {
        if (!running || paused) return; frame++; if (frame % 1700 === 0)  {
            wave++; bossSpawned = false; updateHud()
        }
        if (frame % 900 === 0 && !bossSpawned) spawnBoss(); spawnTick++; if (spawnTick > Math.max(22, 65 - wave * 3))  {
            spawnEnemy(); spawnTick = 0
        }
        if (keys.ArrowLeft || keys.a || touch.left) player.x -= player.speed; if (keys.ArrowRight || keys.d || touch.right) player.x += player.speed; player.x = Math.max(25, Math.min(W - 25, player.x)); if ((keys[' '] || touch.fire) && running) shoot(); if (fireCooldown > 0) fireCooldown--; if (invulnerable > 0) invulnerable--; if (player.rapid > 0) player.rapid--; if (player.shield > 0) player.shield--;
        for (const s of stars)  {
            s.y += s.z; if (s.y > H)  {
                s.y = 0; s.x = Math.random() * W
            }
        }
        for (let i = bullets.length - 1; i >= 0; i--)  {
            const b = bullets[i]; b.x += b.vx; b.y += b.vy; if (b.y < 0 || b.x < 0 || b.x > W)  {
                bullets.splice(i, 1); continue
            }
            for (let j = enemies.length - 1; j >= 0; j--)  {
                const e = enemies[j]; if (Math.hypot(b.x - e.x, b.y - e.y) < e.r + b.r)  {
                    bullets.splice(i, 1); if (damageEnemy(e))  {
                        enemies.splice(j, 1)
                    }
                    break
                }
            }
            if (boss && Math.hypot(b.x - boss.x, b.y - boss.y) < boss.r + b.r)  {
                bullets.splice(i, 1); boss.hp--; if (boss.hp <= 0)  {
                    score += 500 + wave * 50; burst(boss.x, boss.y, '#ffce55', 55); boss = null; victorySound(); updateHud()
                }
            }
        }
        for (let i = enemies.length - 1; i >= 0; i--)  {
            const e = enemies[i]; e.y += e.speed; e.phase += .04; if (e.type === 'hunter') e.x += Math.sign(player.x - e.x) * 1.05; if (e.type === 'phantom') e.x += Math.sin(e.phase) * 2.4; if (e.type === 'sniper') e.x += Math.sin(e.phase * .6) * .65; if (e.type === 'hunter' || e.type === 'sniper')  {
                e.shoot--; if (e.shoot <= 0 && e.y > 20 && e.y < H - 100)  {
                    enemyShoot(e); e.shoot = e.type === 'sniper' ? 105 : 145
                }
            }
            if (e.y > H + 40)  {
                enemies.splice(i, 1); continue
            }
            if (Math.hypot(e.x - player.x, e.y - player.y) < e.r + 19)  {
                enemies.splice(i, 1); hitPlayer()
            }
        }
        for (let i = enemyBullets.length - 1; i >= 0; i--)  {
            const b = enemyBullets[i]; b.x += b.vx; b.y += b.vy; if (b.y > H + 20 || b.x < -20 || b.x > W + 20)  {
                enemyBullets.splice(i, 1); continue
            }
            if (Math.hypot(b.x - player.x, b.y - player.y) < b.r + 17)  {
                enemyBullets.splice(i, 1); hitPlayer()
            }
        }
        if (boss)  {
            boss.x += boss.dir * 2.2; if (boss.x > W - 90 || boss.x < 90) boss.dir *= -1; boss.shoot--; if (boss.shoot <= 0)  {
                for (let k = -1; k <= 1; k++)enemyBullets.push( {
                    x: boss.x, y: boss.y + 35, vx: k * 1.8, vy: 4.2, r: 6, color: '#ffb34d'
                }); boss.shoot = 48
            }
        }
        for (let i = powerups.length - 1; i >= 0; i--)  {
            const p = powerups[i]; p.y += p.vy; if (Math.hypot(p.x - player.x, p.y - player.y) < 28)  {
                if (p.type === 'rapid') player.rapid = 600; else player.shield = 1; score += 10; powerups.splice(i, 1); tone(850, .2, 'sine', .04); updateHud()
            }
            else if (p.y > H) powerups.splice(i, 1)
        }
        for (let i = particles.length - 1; i >= 0; i--)  {
            const p = particles[i]; p.x += p.vx; p.y += p.vy; p.life--; if (p.life <= 0) particles.splice(i, 1)
        }
    }
    function drawShip()  {
        ctx.save(); ctx.translate(player.x, player.y); if (invulnerable > 0 && frame % 8 < 4) ctx.globalAlpha = .35; ctx.shadowBlur = 18; ctx.shadowColor = '#00eaff'; ctx.fillStyle = '#53eaff'; ctx.beginPath(); ctx.moveTo(0, -27); ctx.lineTo(19, 20); ctx.lineTo(5, 14); ctx.lineTo(0, 21); ctx.lineTo(-5, 14); ctx.lineTo(-19, 20); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(0, -5, 5, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#ff9d35'; ctx.beginPath(); ctx.moveTo(-7, 17); ctx.lineTo(0, 34 + Math.random() * 9); ctx.lineTo(7, 17); ctx.fill(); if (player.shield > 0)  {
            ctx.strokeStyle = '#62faff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, 31, 0, Math.PI * 2); ctx.stroke()
        }
        ctx.restore()
    }
    function drawEnemy(e)  {
        ctx.save(); ctx.translate(e.x, e.y); ctx.shadowBlur = 15; ctx.shadowColor = e.color; ctx.fillStyle = e.color; ctx.strokeStyle = e.color; ctx.lineWidth = 3; if (e.type === 'hunter')  {
            ctx.beginPath(); ctx.moveTo(0, e.r + 5); ctx.lineTo(e.r, 0); ctx.lineTo(8, -e.r); ctx.lineTo(0, -e.r / 2); ctx.lineTo(-8, -e.r); ctx.lineTo(-e.r, 0); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(-7, -3, 14, 5)
        }
        else if (e.type === 'phantom')  {
            ctx.globalAlpha = .8; ctx.beginPath(); ctx.arc(0, 0, e.r, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#07102d'; ctx.beginPath(); ctx.arc(0, 0, e.r * .55, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(-10, -4, 5, 4); ctx.fillRect(5, -4, 5, 4)
        }
        else if (e.type === 'sniper')  {
            ctx.beginPath(); ctx.moveTo(0, -e.r - 5); ctx.lineTo(e.r + 5, 0); ctx.lineTo(0, e.r + 5); ctx.lineTo(-e.r - 5, 0); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(-3, -e.r, 6, e.r * 2)
        }
        else  {
            ctx.beginPath(); ctx.arc(0, 0, e.r, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#11172d'; ctx.fillRect(-e.r * .55, -3, e.r * 1.1, 6)
        }
        ctx.restore(); if (e.maxHp > 1)  {
            ctx.fillStyle = '#321d36'; ctx.fillRect(e.x - e.r, e.y - e.r - 9, e.r * 2, 3); ctx.fillStyle = '#7dff9a'; ctx.fillRect(e.x - e.r, e.y - e.r - 9, e.r * 2 * (e.hp / e.maxHp), 3)
        }
    }
    function draw()  {
        ctx.clearRect(0, 0, W, H); const grad = ctx.createLinearGradient(0, 0, 0, H); grad.addColorStop(0, '#030817'); grad.addColorStop(1, '#091a35'); ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H); for (const s of stars)  {
            ctx.fillStyle = `rgba(190,230,255,${.3 + s.z * .25})`; ctx.fillRect(s.x, s.y, s.z, s.z * 2.4)
        }
        ctx.strokeStyle = '#12375a'; ctx.globalAlpha = .2; for (let y = 0; y < H; y += 65)  {
            ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke()
        }
        ctx.globalAlpha = 1; for (const b of bullets)  {
            ctx.shadowBlur = 12; ctx.shadowColor = '#56faff'; ctx.fillStyle = '#bfffff'; ctx.fillRect(b.x - 2, b.y - 9, 4, 16)
        }
        ctx.shadowBlur = 0; for (const b of enemyBullets)  {
            ctx.fillStyle = b.color; ctx.shadowBlur = 12; ctx.shadowColor = b.color; ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill()
        }
        ctx.shadowBlur = 0; for (const e of enemies) drawEnemy(e); if (boss)  {
            ctx.save(); ctx.translate(boss.x, boss.y); ctx.shadowBlur = 25; ctx.shadowColor = '#ff315f'; ctx.fillStyle = '#9e245d'; ctx.beginPath(); ctx.moveTo(0, -boss.r); ctx.lineTo(boss.r, 0); ctx.lineTo(boss.r * .65, boss.r * .7); ctx.lineTo(0, boss.r * .45); ctx.lineTo(-boss.r * .65, boss.r * .7); ctx.lineTo(-boss.r, 0); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(-20, -8, 12, 8); ctx.fillRect(8, -8, 12, 8); ctx.restore(); ctx.fillStyle = '#38142c'; ctx.fillRect(W / 2 - 160, 20, 320, 9); ctx.fillStyle = '#ff3e74'; ctx.fillRect(W / 2 - 160, 20, 320 * boss.hp / boss.maxHp, 9); ctx.fillStyle = '#fff'; ctx.font = '12px Arial'; ctx.textAlign = 'center'; ctx.fillText('GALACTIC BOSS', W / 2, 14)
        }
        for (const p of powerups)  {
            ctx.fillStyle = p.type === 'rapid' ? '#ffe66d' : '#62faff'; ctx.shadowBlur = 14; ctx.shadowColor = ctx.fillStyle; ctx.beginPath(); ctx.arc(p.x, p.y, 11, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#071326'; ctx.font = 'bold 12px Arial'; ctx.textAlign = 'center'; ctx.fillText(p.type === 'rapid' ? 'R' : 'S', p.x, p.y + 4)
        }
        ctx.shadowBlur = 0; for (const p of particles)  {
            ctx.globalAlpha = Math.max(0, p.life / 40); ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill()
        }
        ctx.globalAlpha = 1; if (player) drawShip(); if (paused && running)  {
            ctx.fillStyle = '#fff'; ctx.font = 'bold 42px Arial'; ctx.textAlign = 'center'; ctx.fillText('PAUSED', W / 2, H / 2)
        }
    }
    function loop()  {
        update(); draw(); requestAnimationFrame(loop)
    }
    function togglePause()  {
        if (!running) return; paused = !paused; $('pauseBtn').textContent = paused ? '▶ RESUME' : 'Ⅱ PAUSE'; if (paused) stopMusic(); else startMusic()
    }
    window.addEventListener('keydown', e =>  {
        keys[e.key] = true; if ([' ', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) e.preventDefault(); if (e.key.toLowerCase() === 'p') togglePause()
    }); window.addEventListener('keyup', e => keys[e.key] = false);
    function bindHold(id, prop)  {
        const el = $(id); el.addEventListener('pointerdown', e =>  {
            e.preventDefault(); touch[prop] = true; audio()
        });['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => el.addEventListener(ev, () => touch[prop] = false))
    }
    bindHold('leftBtn', 'left'); bindHold('rightBtn', 'right'); bindHold('fireBtn', 'fire');
    $('startBtn').onclick = () =>  {
        reset(); audio()
    }; $('againBtn').onclick = () =>  {
        reset(); audio()
    }; $('restartBtn').onclick = () =>  {
        reset(); audio()
    }; $('pauseBtn').onclick = togglePause; $('soundBtn').onclick = () =>  {
        soundOn = !soundOn; $('soundBtn').textContent = soundOn ? '♫ SOUND ON' : '♫ SOUND OFF'; if (soundOn)  {
            audio(); startMusic()
        }
        else stopMusic()
    };
    canvas.addEventListener('pointerdown', e =>  {
        audio(); const rect = canvas.getBoundingClientRect(), x = (e.clientX - rect.left) * W / rect.width; player.x = x; touch.fire = true
    }); canvas.addEventListener('pointerup', () => touch.fire = false); canvas.addEventListener('pointerleave', () => touch.fire = false);
    player =  {
        x: W / 2, y: H - 75, w: 38, h: 48, speed: 6, rapid: 0, shield: 0
    }; updateHud(); loop();
})();
