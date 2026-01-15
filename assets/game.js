   


         
         carVelocity = 0
         carDirection = 0
         
         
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

            cosa = Math.cos(carDirection);
            sina = Math.sin(carDirection);
            front = [Math.cos(xAngle) * sina, Math.sin(xAngle), Math.cos(xAngle) * cosa]
                              //https://discussions.unity.com/t/top-down-2d-car-physics/102182/4


                              /*sing UnityEngine;
using System.Collections;

public class 2dCarController : MonoBehaviour {

	public float acceleration;
	public float steering;
	private Rigidbody2D rb;

	void Start () {
		rb = GetComponent<Rigidbody2D>();
	}

	void FixedUpdate () {
		float h = -Input.GetAxis("Horizontal");
		float v = Input.GetAxis("Vertical");

		Vector2 speed = transform.up * (v * acceleration);
		rb.AddForce(speed);

		float direction = Vector2.Dot(rb.velocity, rb.GetRelativeVector(Vector2.up));
		if(direction >= 0.0f) {
			rb.rotation += h * steering * (rb.velocity.magnitude / 5.0f);
			//rb.AddTorque((h * steering) * (rb.velocity.magnitude / 10.0f));
		} else {
			rb.rotation -= h * steering * (rb.velocity.magnitude / 5.0f);
			//rb.AddTorque((-h * steering) * (rb.velocity.magnitude / 10.0f));
		}

		Vector2 forward = new Vector2(0.0f, 0.5f);
		float steeringRightAngle;
		if(rb.angularVelocity > 0) {
			steeringRightAngle = -90;
		} else {
			steeringRightAngle = 90;
		}

		Vector2 rightAngleFromForward = Quaternion.AngleAxis(steeringRightAngle, Vector3.forward) * forward;
		Debug.DrawLine((Vector3)rb.position, (Vector3)rb.GetRelativePoint(rightAngleFromForward), Color.green);

		float driftForce = Vector2.Dot(rb.velocity, rb.GetRelativeVector(rightAngleFromForward.normalized));

		Vector2 relativeForce = (rightAngleFromForward.normalized * -1.0f) * (driftForce * 10.0f);


		Debug.DrawLine((Vector3)rb.position, (Vector3)rb.GetRelativePoint(relativeForce), Color.red);

		rb.AddForce(rb.GetRelativeVector(relativeForce));
	}
}*/
            // movement
            prevPos = [...cameraPos];
            if (keys["KeyW"]) {
               carVelocity += 1
               
            }
  
            if (keys["KeyS"]) {
               carVelocity -= 1
               
             //  carVelocity[0] = carVelocity[0]*0.9;
              // carVelocity[1] = carVelocity[1]*0.9;
            }

            if (keys["KeyA"]) {
               carDirection -= 0.05
             //  carVelocity[0] = carVelocity[0]*0.9;
              // carVelocity[1] = carVelocity[1]*0.9;
            }

            if (keys["KeyD"]) {
               carDirection += 0.05
             //  carVelocity[0] = carVelocity[0]*0.9;
              // carVelocity[1] = carVelocity[1]*0.9;
            }
              
  
            cameraPos[2] += Math.cos(carDirection)*carVelocity
            cameraPos[0] += Math.sin(carDirection)*carVelocity
  
            


            // 3d render
            gl.clearColor(0.5, 0.8, 0.9, 1); 


            gl.enable(gl.DEPTH_TEST);


            gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
            
            viewMatrix = lookAt(cameraPos, front);


            
            c = Math.cos(carDirection)
            s = Math.sin(carDirection)
            scale = 3;
   
            modelMatrix = [c*scale,0,-s*scale,0, 
                             0,scale,0,0, 
                           s*scale,0,c*scale,0, 
                          cameraPos[0],cameraPos[1],cameraPos[2],1];

         //   modelMatrix = [4,0,0,0,  
           //               0,4,0,0,   
             //             0,0,4,0,   
               //           cameraPos[0],cameraPos[1],cameraPos[2],1]

            gl.uniformMatrix4fv(pLoc, false, projMatrix);
            gl.uniformMatrix4fv(vLoc, false, viewMatrix);
            gl.uniformMatrix4fv(mLoc, false, modelMatrix);
            gl.uniform3fv(cLoc, [1,1,1]);
                   

            gl.bindTexture(gl.TEXTURE_2D, carTexture);

            gl.drawArrays(gl.TRIANGLES, 0, autoVertices.length/8);

            gl.uniformMatrix4fv(vLoc, false, viewMatrix);
       
            //ground
          //  gl.uniform3fv(lLoc, normalize([3,7,4]));

            gl.bindTexture(gl.TEXTURE_2D, grassTexture);
            modelMatrix = [1000,0,0,0, 0,5,0,0, 0,0,1000,0, 0,0,0,1];
            gl.uniformMatrix4fv(mLoc, false, modelMatrix);

            gl.drawArrays(gl.TRIANGLES, autoVertices.length/8, groundVertices.length/8);





            gl.bindTexture(gl.TEXTURE_2D, roadTexture);
            modelMatrix = [500,0,0,0, 0,500,0,0, 0,0,500,0, -4000,0.1,0,1];
            gl.uniformMatrix4fv(mLoc, false, modelMatrix);

            gl.drawArrays(gl.TRIANGLES, autoVertices.length/8+groundVertices.length/8, trackVertices.length/8);







            }
            

         



         setInterval(gameloop, 1000 / 30);