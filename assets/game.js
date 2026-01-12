   


         // gameloop
         let firstFrame = true;
         function gameloop() {
  

    
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            textCanvas.width = canvas.width;
            textCanvas.height = canvas.height;
            ctx.font = "50px Arial";
            ctx.fillStyle = 'white';
            gl.viewport(0,0,canvas.width,canvas.height);
            projMatrix = [0.5/ang, 0 , 0, 0,
                           0, 0.5*(canvas.width/canvas.height)/ang, 0, 0,
                           0, 0, -(maxRender+minRender)/(maxRender-minRender), -1,
                           0, 0, (-2*maxRender*minRender)/(maxRender-minRender), 0 
                        ];

            cosa = Math.cos(yAngle);
            sina = Math.sin(yAngle);
            front = [Math.cos(xAngle) * sina, Math.sin(xAngle), Math.cos(xAngle) * cosa]

            // movement
            prevPos = [...cameraPos];
            if (keys["KeyW"]) {
               cameraPos[0] += sina * speed;
               cameraPos[2] += cosa * speed;
            }
            if (keys["KeyA"]) {
               cameraPos[0] -= cosa * speed;
               cameraPos[2] += sina * speed;
            }
            if (keys["KeyS"]) {
               cameraPos[0] -= sina * speed;
               cameraPos[2] -= cosa * speed;
            }
            if (keys["KeyD"]) {
               cameraPos[0] += cosa * speed;
               cameraPos[2] -= sina * speed;
            }

  
            


            // 3d render
            gl.clearColor(0.5, 0.8, 0.9, 1); 


            gl.enable(gl.DEPTH_TEST);


            gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
            
            viewMatrix = lookAt(cameraPos, front);


            
       
            //ground
          //  gl.uniform3fv(lLoc, normalize([3,7,4]));

            gl.bindTexture(gl.TEXTURE_2D, grassTexture);
            modelMatrix = [100,0,0,0, 0,5,0,0, 0,0,100,0, 0,0,0,1];
            gl.uniformMatrix4fv(pLoc, false, projMatrix);
            gl.uniformMatrix4fv(vLoc, false, viewMatrix);
            gl.uniformMatrix4fv(mLoc, false, modelMatrix);
            gl.uniform3fv(cLoc, [1,1,1]);
            
            gl.drawArrays(gl.TRIANGLES, autoVertices.length/8, groundVertices.length/8);


            gl.bindTexture(gl.TEXTURE_2D, carTexture);
            modelMatrix = [2,0,0,0, 0,2,0,0, 0,0,2,0, 0,2,0,1];
            gl.uniformMatrix4fv(pLoc, false, projMatrix);
            gl.uniformMatrix4fv(vLoc, false, viewMatrix);
            gl.uniformMatrix4fv(mLoc, false, modelMatrix);
        

    

            gl.drawArrays(gl.TRIANGLES, 0, autoVertices.length/8);



            }
            

         



         setInterval(gameloop, 1000 / 30);